/** Messages of num.operative (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const operativeMessages: Messages = {
  'de-CH': {
    'num.operative.read.asked': '{task} gleich wie viel?',
    'num.operative.read.operand':
      '{x, select, box {wie viel} other {{x}}} {op, select, add {plus} other {minus}} {y, select, box {wie viel} other {{y}}} gleich {r}',
    'num.operative.prompt.next':
      'Schönes Päckchen: Die Zahlen ändern sich nach einer Regel. Welches Ergebnis hat die letzte Aufgabe? {column}',
    'num.operative.prompt.operand':
      'Schönes Päckchen: Welche Zahl gehört in das leere Feld? {column}',
    'num.operative.prompt.line10':
      'Schönes Päckchen: Stell dir vor, es geht so weiter. Welches Ergebnis hat die Aufgabe in Zeile 10? {column}',
    'num.operative.prompt.change':
      'Schönes Päckchen: Wie verändert sich das Ergebnis von Zeile zu Zeile? {column}',
    'num.operative.prompt.odd':
      'Störenfried: Eine Aufgabe ist richtig gerechnet, passt aber nicht zum Muster. Welche? {column}',
    'num.operative.prompt.mistake':
      'Fehler gesucht: Ein Ergebnis in diesem Päckchen ist falsch. Wie heisst das richtige Ergebnis? {column}',
    'num.operative.option.change':
      '{rdir, select, up {Es wird jedes Mal um {rk} grösser.} down {Es wird jedes Mal um {rk} kleiner.} other {Es bleibt gleich.}}',
    'num.operative.step.compare':
      'Vergleiche die Zeilen: Die erste Zahl {xdir, select, up {wird jedes Mal um {xk} grösser} down {wird jedes Mal um {xk} kleiner} other {bleibt gleich}}, die zweite Zahl {ydir, select, up {wird jedes Mal um {yk} grösser} down {wird jedes Mal um {yk} kleiner} other {bleibt gleich}}.',
    'num.operative.rule.add':
      '{kind, select, keep {Bei Plus: Was die eine Zahl dazubekommt, gibt die andere ab. Das Ergebnis bleibt gleich.} other {Bei Plus ändert sich das Ergebnis gleich viel wie die Zahl, die sich ändert.}}',
    'num.operative.rule.sub':
      '{kind, select, keep {Bei Minus: Werden beide Zahlen gleich viel grösser oder kleiner, bleibt der Unterschied gleich.} first {Bei Minus: Ändert sich die erste Zahl, ändert sich das Ergebnis gleich viel.} other {Bei Minus wirkt die zweite Zahl umgekehrt: Wird sie grösser, wird das Ergebnis kleiner. Wird sie kleiner, wird das Ergebnis grösser.}}',
    'num.operative.rule.mul':
      'Bei Mal: Wird ein Faktor um 1 grösser, kommt der andere Faktor einmal dazu, eine Reihe mehr.',
    'num.operative.rule.div':
      'Bei Geteilt: Wird die erste Zahl um den Teiler grösser, passt der Teiler einmal mehr hinein.',
    'num.operative.step.result-change':
      'Das Ergebnis {rdir, select, up {wird also jedes Mal um {rk} grösser} down {wird also jedes Mal um {rk} kleiner} other {bleibt also gleich}}.',
    'num.operative.step.next': 'Die nächste Aufgabe: {eq}',
    'num.operative.step.operand':
      'Damit das Muster stimmt, ist die {which, select, x {erste} other {zweite}} Zahl {v}: {eq}',
    'num.operative.step.count-on': 'Zähle ab Zeile {line} weiter bis Zeile 10: {list}',
    'num.operative.step.line10': 'Zeile 10: {eq}',
    'num.operative.step.columns':
      'Schau jede Spalte für sich an. Erste Zahlen: {xs}. Zweite Zahlen: {ys}.',
    'num.operative.step.odd':
      'In Zeile {line} passt die {which, select, x {erste} other {zweite}} Zahl nicht zum Muster: Dort müsste {expected} stehen, es steht aber {actual}.',
    'num.operative.step.odd-fits':
      'Die Aufgabe in Zeile {line} ist richtig gerechnet, {eq}, aber sie ist der Störenfried.',
    'num.operative.step.mistake': 'In Zeile {line} passt das Ergebnis {wrong} nicht zum Muster.',
    'num.operative.step.fix': 'Richtig ist: {eq}',
    'num.operative.hint.compare':
      'Vergleiche jede Zeile mit der Zeile davor: Was bleibt gleich, was ändert sich?',
    'num.operative.hint.odd':
      'Schau jede Spalte für sich an: Wo passt eine Zahl nicht in die Reihe?',
    'num.operative.hint.mistake':
      'Wie ändern sich die Ergebnisse von Zeile zu Zeile? Wo passt ein Ergebnis nicht?',
    'num.operative.feedback.add-rule-for-sub':
      'Bei Minus wirkt die zweite Zahl umgekehrt: {ydir, select, up {Wird sie grösser, wird das Ergebnis kleiner.} other {Wird sie kleiner, wird das Ergebnis grösser.}}',
    'num.operative.feedback.additive-product':
      'Bei Mal kommt mehr dazu: Wird ein Faktor um {k} grösser, kommt der andere Faktor {f} {k, plural, one {einmal} other {#-mal}} dazu. Das Ergebnis wird um {c} grösser.',
    'num.operative.feedback.next-line':
      'Zeile {line} wirkt falsch, weil ihre Nachbarzeile nicht passt. Prüfe jede Zahl mit ihrer ganzen Spalte.',
  },
  'fr-CH': {
    'num.operative.read.asked': `{task} égale combien${NNBSP}?`,
    'num.operative.read.operand':
      '{x, select, box {combien} other {{x}}} {op, select, add {plus} other {moins}} {y, select, box {combien} other {{y}}} égale {r}',
    'num.operative.prompt.next': `Série de calculs${NBSP}: les nombres changent selon une règle. Quel est le résultat du dernier calcul${NNBSP}? {column}`,
    'num.operative.prompt.operand': `Série de calculs${NBSP}: quel nombre va dans la case vide${NNBSP}? {column}`,
    'num.operative.prompt.line10': `Série de calculs${NBSP}: imagine qu’elle continue ainsi. Quel est le résultat du calcul de la ligne 10${NNBSP}? {column}`,
    'num.operative.prompt.change': `Série de calculs${NBSP}: comment le résultat change-t-il d’une ligne à l’autre${NNBSP}? {column}`,
    'num.operative.prompt.odd': `L’intrus${NBSP}: un calcul est juste, mais il ne suit pas la régularité. Lequel${NNBSP}? {column}`,
    'num.operative.prompt.mistake': `Cherche l’erreur${NBSP}: un résultat de cette série est faux. Quel est le bon résultat${NNBSP}? {column}`,
    'num.operative.option.change':
      '{rdir, select, up {Il augmente de {rk} à chaque fois.} down {Il diminue de {rk} à chaque fois.} other {Il reste le même.}}',
    'num.operative.step.compare': `Compare les lignes${NBSP}: le premier nombre {xdir, select, up {augmente de {xk} à chaque fois} down {diminue de {xk} à chaque fois} other {reste le même}}, le deuxième nombre {ydir, select, up {augmente de {yk} à chaque fois} down {diminue de {yk} à chaque fois} other {reste le même}}.`,
    'num.operative.rule.add': `{kind, select, keep {Avec plus${NBSP}: ce que l’un des nombres reçoit, l’autre le donne. Le résultat reste le même.} other {Avec plus, le résultat change autant que le nombre qui change.}}`,
    'num.operative.rule.sub': `{kind, select, keep {Avec moins${NBSP}: si les deux nombres augmentent ou diminuent d’autant, la différence reste la même.} first {Avec moins${NBSP}: si le premier nombre change, le résultat change d’autant.} other {Avec moins, le deuxième nombre agit à l’envers${NBSP}: s’il augmente, le résultat diminue. S’il diminue, le résultat augmente.}}`,
    'num.operative.rule.mul': `Avec fois${NBSP}: si un facteur augmente de 1, l’autre facteur s’ajoute une fois, une rangée de plus.`,
    'num.operative.rule.div': `Avec divisé par${NBSP}: si le premier nombre augmente du diviseur, le diviseur y entre une fois de plus.`,
    'num.operative.step.result-change':
      'Le résultat {rdir, select, up {augmente donc de {rk} à chaque fois} down {diminue donc de {rk} à chaque fois} other {reste donc le même}}.',
    'num.operative.step.next': `Le calcul suivant${NBSP}: {eq}`,
    'num.operative.step.operand': `Pour que la régularité soit respectée, le {which, select, x {premier} other {deuxième}} nombre est {v}${NBSP}: {eq}`,
    'num.operative.step.count-on': `Continue depuis la ligne {line} jusqu’à la ligne 10${NBSP}: {list}`,
    'num.operative.step.line10': `Ligne 10${NBSP}: {eq}`,
    'num.operative.step.columns': `Regarde chaque colonne séparément. Premiers nombres${NBSP}: {xs}. Deuxièmes nombres${NBSP}: {ys}.`,
    'num.operative.step.odd': `À la ligne {line}, le {which, select, x {premier} other {deuxième}} nombre ne suit pas la régularité${NBSP}: il faudrait {expected}, mais il y a {actual}.`,
    'num.operative.step.odd-fits':
      'Le calcul de la ligne {line} est juste, {eq}, mais c’est l’intrus.',
    'num.operative.step.mistake':
      'À la ligne {line}, le résultat {wrong} ne suit pas la régularité.',
    'num.operative.step.fix': `Le bon calcul${NBSP}: {eq}`,
    'num.operative.hint.compare': `Compare chaque ligne avec la précédente${NBSP}: qu’est-ce qui reste, qu’est-ce qui change${NNBSP}?`,
    'num.operative.hint.odd': `Regarde chaque colonne séparément${NBSP}: où un nombre ne suit-il pas la suite${NNBSP}?`,
    'num.operative.hint.mistake': `Comment les résultats changent-ils d’une ligne à l’autre${NNBSP}? Où un résultat ne va-t-il pas${NNBSP}?`,
    'num.operative.feedback.add-rule-for-sub': `Avec moins, le deuxième nombre agit à l’envers${NBSP}: {ydir, select, up {s’il augmente, le résultat diminue.} other {s’il diminue, le résultat augmente.}}`,
    'num.operative.feedback.additive-product': `Avec fois, il s’ajoute davantage${NBSP}: si un facteur augmente de {k}, l’autre facteur {f} s’ajoute {k, plural, one {une fois} other {# fois}}. Le résultat augmente de {c}.`,
    'num.operative.feedback.next-line':
      'La ligne {line} semble fausse parce que sa voisine ne suit pas la régularité. Vérifie chaque nombre avec toute sa colonne.',
  },
  'it-CH': {
    'num.operative.read.asked': '{task} uguale quanto?',
    'num.operative.read.operand':
      '{x, select, box {quanto} other {{x}}} {op, select, add {più} other {meno}} {y, select, box {quanto} other {{y}}} uguale {r}',
    'num.operative.prompt.next':
      'Serie di calcoli: i numeri cambiano secondo una regola. Qual è il risultato dell’ultimo calcolo? {column}',
    'num.operative.prompt.operand':
      'Serie di calcoli: quale numero va nella casella vuota? {column}',
    'num.operative.prompt.line10':
      'Serie di calcoli: immagina che continui così. Qual è il risultato del calcolo nella riga 10? {column}',
    'num.operative.prompt.change':
      'Serie di calcoli: come cambia il risultato da una riga all’altra? {column}',
    'num.operative.prompt.odd':
      'L’intruso: un calcolo è giusto, ma non segue la regolarità. Quale? {column}',
    'num.operative.prompt.mistake':
      'Trova l’errore: un risultato di questa serie è sbagliato. Qual è il risultato giusto? {column}',
    'num.operative.option.change':
      '{rdir, select, up {Aumenta ogni volta di {rk}.} down {Diminuisce ogni volta di {rk}.} other {Resta uguale.}}',
    'num.operative.step.compare':
      'Confronta le righe: il primo numero {xdir, select, up {aumenta ogni volta di {xk}} down {diminuisce ogni volta di {xk}} other {resta uguale}}, il secondo numero {ydir, select, up {aumenta ogni volta di {yk}} down {diminuisce ogni volta di {yk}} other {resta uguale}}.',
    'num.operative.rule.add':
      '{kind, select, keep {Con il più: quello che un numero riceve, l’altro lo dà. Il risultato resta uguale.} other {Con il più il risultato cambia quanto il numero che cambia.}}',
    'num.operative.rule.sub':
      '{kind, select, keep {Con il meno: se tutti e due i numeri aumentano o diminuiscono di altrettanto, la differenza resta uguale.} first {Con il meno: se cambia il primo numero, il risultato cambia di altrettanto.} other {Con il meno il secondo numero agisce al contrario: se aumenta, il risultato diminuisce. Se diminuisce, il risultato aumenta.}}',
    'num.operative.rule.mul':
      'Con il per: se un fattore aumenta di 1, l’altro fattore si aggiunge una volta, una fila in più.',
    'num.operative.rule.div':
      'Con il diviso: se il primo numero aumenta del divisore, il divisore ci sta una volta in più.',
    'num.operative.step.result-change':
      'Il risultato {rdir, select, up {aumenta quindi ogni volta di {rk}} down {diminuisce quindi ogni volta di {rk}} other {resta quindi uguale}}.',
    'num.operative.step.next': 'Il calcolo successivo: {eq}',
    'num.operative.step.operand':
      'Perché la regolarità sia rispettata, il {which, select, x {primo} other {secondo}} numero è {v}: {eq}',
    'num.operative.step.count-on': 'Continua dalla riga {line} fino alla riga 10: {list}',
    'num.operative.step.line10': 'Riga 10: {eq}',
    'num.operative.step.columns':
      'Guarda ogni colonna da sola. Primi numeri: {xs}. Secondi numeri: {ys}.',
    'num.operative.step.odd':
      'Nella riga {line} il {which, select, x {primo} other {secondo}} numero non segue la regolarità: ci dovrebbe essere {expected}, ma c’è {actual}.',
    'num.operative.step.odd-fits': 'Il calcolo nella riga {line} è giusto, {eq}, ma è l’intruso.',
    'num.operative.step.mistake': 'Nella riga {line} il risultato {wrong} non segue la regolarità.',
    'num.operative.step.fix': 'Il calcolo giusto: {eq}',
    'num.operative.hint.compare':
      'Confronta ogni riga con quella prima: che cosa resta uguale, che cosa cambia?',
    'num.operative.hint.odd':
      'Guarda ogni colonna da sola: dove un numero non segue la successione?',
    'num.operative.hint.mistake':
      'Come cambiano i risultati da una riga all’altra? Dove un risultato non va?',
    'num.operative.feedback.add-rule-for-sub':
      'Con il meno il secondo numero agisce al contrario: {ydir, select, up {se aumenta, il risultato diminuisce.} other {se diminuisce, il risultato aumenta.}}',
    'num.operative.feedback.additive-product':
      'Con il per si aggiunge di più: se un fattore aumenta di {k}, l’altro fattore {f} si aggiunge {k, plural, one {una volta} other {# volte}}. Il risultato aumenta di {c}.',
    'num.operative.feedback.next-line':
      'La riga {line} sembra sbagliata perché la riga vicina non segue la regolarità. Controlla ogni numero con tutta la sua colonna.',
  },
  en: {
    'num.operative.read.asked': '{task} equals how much?',
    'num.operative.read.operand':
      '{x, select, box {how much} other {{x}}} {op, select, add {plus} other {minus}} {y, select, box {how much} other {{y}}} equals {r}',
    'num.operative.prompt.next':
      'Pattern column: the numbers change by a rule. What is the result of the last task? {column}',
    'num.operative.prompt.operand': 'Pattern column: which number goes in the empty box? {column}',
    'num.operative.prompt.line10':
      'Pattern column: imagine it goes on like this. What is the result of the task in line 10? {column}',
    'num.operative.prompt.change':
      'Pattern column: how does the result change from line to line? {column}',
    'num.operative.prompt.odd':
      'Odd one out: one task is worked out correctly but does not fit the pattern. Which one? {column}',
    'num.operative.prompt.mistake':
      'Find the mistake: one result in this column is wrong. What is the right result? {column}',
    'num.operative.option.change':
      '{rdir, select, up {It grows by {rk} each time.} down {It shrinks by {rk} each time.} other {It stays the same.}}',
    'num.operative.step.compare':
      'Compare the lines: the first number {xdir, select, up {grows by {xk} each time} down {shrinks by {xk} each time} other {stays the same}}, the second number {ydir, select, up {grows by {yk} each time} down {shrinks by {yk} each time} other {stays the same}}.',
    'num.operative.rule.add':
      '{kind, select, keep {With plus: what one number gains, the other gives away. The result stays the same.} other {With plus, the result changes as much as the number that changes.}}',
    'num.operative.rule.sub':
      '{kind, select, keep {With minus: if both numbers grow or shrink by the same amount, the difference stays the same.} first {With minus: if the first number changes, the result changes by as much.} other {With minus, the second number works the other way round: if it grows, the result shrinks. If it shrinks, the result grows.}}',
    'num.operative.rule.mul':
      'With times: if one factor grows by 1, the other factor is added once more, one more row.',
    'num.operative.rule.div':
      'With divided by: if the first number grows by the divisor, the divisor fits in once more.',
    'num.operative.step.result-change':
      'So the result {rdir, select, up {grows by {rk} each time} down {shrinks by {rk} each time} other {stays the same}}.',
    'num.operative.step.next': 'The next task: {eq}',
    'num.operative.step.operand':
      'For the pattern to fit, the {which, select, x {first} other {second}} number is {v}: {eq}',
    'num.operative.step.count-on': 'Count on from line {line} to line 10: {list}',
    'num.operative.step.line10': 'Line 10: {eq}',
    'num.operative.step.columns':
      'Look at each column on its own. First numbers: {xs}. Second numbers: {ys}.',
    'num.operative.step.odd':
      'In line {line}, the {which, select, x {first} other {second}} number does not fit the pattern: it should be {expected}, but it is {actual}.',
    'num.operative.step.odd-fits':
      'The task in line {line} is worked out correctly, {eq}, but it is the odd one out.',
    'num.operative.step.mistake': 'In line {line}, the result {wrong} does not fit the pattern.',
    'num.operative.step.fix': 'The right task: {eq}',
    'num.operative.hint.compare':
      'Compare each line with the line before: what stays the same, what changes?',
    'num.operative.hint.odd':
      'Look at each column on its own: where does a number not fit the row?',
    'num.operative.hint.mistake':
      'How do the results change from line to line? Where does a result not fit?',
    'num.operative.feedback.add-rule-for-sub':
      'With minus, the second number works the other way round: {ydir, select, up {if it grows, the result shrinks.} other {if it shrinks, the result grows.}}',
    'num.operative.feedback.additive-product':
      'With times, more is added: if one factor grows by {k}, the other factor {f} is added {k, plural, one {once} =2 {twice} other {# times}}. The result grows by {c}.',
    'num.operative.feedback.next-line':
      'Line {line} looks wrong because the line next to it does not fit. Check each number against its whole column.',
  },
  rm: {
    'num.operative.read.asked': '{task} egual quant?',
    'num.operative.read.operand':
      '{x, select, box {quant} other {{x}}} {op, select, add {plus} other {minus}} {y, select, box {quant} other {{y}}} egual {r}',
    'num.operative.prompt.next':
      'Seria da quints: Ils dumbers sa midan tenor ina regla. Tge resultat ha l’ultim quint? {column}',
    'num.operative.prompt.operand': 'Seria da quints: Tge dumber tutga en il champ vid? {column}',
    'num.operative.prompt.line10':
      'Seria da quints: Ta imaginescha ch’i va uschia vinavant. Tge resultat ha il quint en la lingia 10? {column}',
    'num.operative.prompt.change':
      'Seria da quints: Co sa mida il resultat da lingia a lingia? {column}',
    'num.operative.prompt.odd':
      'Disturbader: In quint è endretg, ma el na correspunda betg al muster. Tgenin? {column}',
    'num.operative.prompt.mistake':
      'Tschertga la sbagl: In resultat en questa seria è fallà. Tge è il resultat endretg? {column}',
    'num.operative.option.change':
      '{rdir, select, up {El daventa mintga giada {rk} pli grond.} down {El daventa mintga giada {rk} pli pitschen.} other {El resta tuttina.}}',
    'num.operative.step.compare':
      'Cumpara las lingias: L’emprim dumber {xdir, select, up {daventa mintga giada {xk} pli grond} down {daventa mintga giada {xk} pli pitschen} other {resta tuttina}}, il segund dumber {ydir, select, up {daventa mintga giada {yk} pli grond} down {daventa mintga giada {yk} pli pitschen} other {resta tuttina}}.',
    'num.operative.rule.add':
      '{kind, select, keep {Cun plus: Quai ch’in dumber survegn, dat l’auter giu. Il resultat resta tuttina.} other {Cun plus sa mida il resultat tuttina bler sco il dumber che sa mida.}}',
    'num.operative.rule.sub':
      '{kind, select, keep {Cun minus: Sche omadus dumbers daventan tuttina bler pli gronds u pli pitschens, resta la differenza tuttina.} first {Cun minus: Sch’il emprim dumber sa mida, sa mida il resultat tuttina bler.} other {Cun minus funcziuna il segund dumber a l’enviers: Sch’el daventa pli grond, daventa il resultat pli pitschen. Sch’el daventa pli pitschen, daventa il resultat pli grond.}}',
    'num.operative.rule.mul':
      'Cun giada: Sch’in factur daventa 1 pli grond, vegn l’auter factur vitiers ina giada, ina retscha dapli.',
    'num.operative.rule.div':
      'Cun dividì tras: Sch’il emprim dumber daventa pli grond per il divisur, ha il divisur ina giada dapli plaz en el.',
    'num.operative.step.result-change':
      'Il resultat {rdir, select, up {daventa pia mintga giada {rk} pli grond} down {daventa pia mintga giada {rk} pli pitschen} other {resta pia tuttina}}.',
    'num.operative.step.next': 'Il proxim quint: {eq}',
    'num.operative.step.operand':
      'Per ch’il muster correspundia, è il {which, select, x {emprim} other {segund}} dumber {v}: {eq}',
    'num.operative.step.count-on': 'Dumbra vinavant da la lingia {line} fin la lingia 10: {list}',
    'num.operative.step.line10': 'Lingia 10: {eq}',
    'num.operative.step.columns':
      'Guarda mintga colonna per sai. Emprims dumbers: {xs}. Segunds dumbers: {ys}.',
    'num.operative.step.odd':
      'En la lingia {line} na correspunda il {which, select, x {emprim} other {segund}} dumber betg al muster: Là stuess star {expected}, i stat dentant {actual}.',
    'num.operative.step.odd-fits':
      'Il quint en la lingia {line} è endretg, {eq}, ma el è il disturbader.',
    'num.operative.step.mistake':
      'En la lingia {line} na correspunda il resultat {wrong} betg al muster.',
    'num.operative.step.fix': 'Il quint endretg: {eq}',
    'num.operative.hint.compare':
      'Cumpara mintga lingia cun la lingia avant: Tge resta tuttina, tge sa mida?',
    'num.operative.hint.odd':
      'Guarda mintga colonna per sai: Nua na correspunda in dumber betg a la retscha?',
    'num.operative.hint.mistake':
      'Co sa midan ils resultats da lingia a lingia? Nua na correspunda in resultat betg?',
    'num.operative.feedback.add-rule-for-sub':
      'Cun minus funcziuna il segund dumber a l’enviers: {ydir, select, up {Sch’el daventa pli grond, daventa il resultat pli pitschen.} other {Sch’el daventa pli pitschen, daventa il resultat pli grond.}}',
    'num.operative.feedback.additive-product':
      'Cun giada vegn vitiers dapli: Sch’in factur daventa {k} pli grond, vegn l’auter factur {f} vitiers {k, plural, one {ina giada} other {# giadas}}. Il resultat daventa {c} pli grond.',
    'num.operative.feedback.next-line':
      'La lingia {line} para fallada, perquai che sia lingia vischina na correspunda betg. Controllescha mintga dumber cun tut sia colonna.',
  },
}
