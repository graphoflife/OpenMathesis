/**
 * Messages of the topic num.add-sub-100 (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.sub100.cross.prompt.missing-second': 'Ergänze: {eq}',
    'num.sub100.cross.prompt.missing-second.spoken': '{m} minus wie viel gibt {r}?',
    'num.sub100.cross.prompt.missing-first': 'Ergänze: {eq}',
    'num.sub100.cross.prompt.missing-first.spoken': 'Wie viel minus {s} gibt {r}?',
    'num.sub100.cross.step.result': 'Ergebnis: {result}. Probe: {check}',
    'num.sub100.cross.step.jump': 'Von {from} bis {to}: {eq}',
    'num.sub100.cross.step.from-ten': 'Vom vollen Zehner aus: {fact}, also {eq}.',
    'num.sub100.cross.step.split-ones':
      'Zerlege {s} in {u} und {rest}. So kommst du zuerst genau auf {ten}.',
    'num.sub100.cross.step.via-ten': '{first}, dann {second}.',
    'num.sub100.cross.step.ones': 'Nimm jetzt die Einer weg: {eq}',
    'num.sub100.cross.step.tens': 'Zerlege {s} in {tens} und {v}. Nimm zuerst die Zehner weg: {eq}',
    'num.sub100.cross.step.almost': '{s} ist fast {round}. Nimm zuerst {round} weg: {eq}',
    'num.sub100.cross.step.give-back': 'Du hast {k} zu viel weggenommen. Gib {k} zurück: {eq}',
    'num.sub100.cross.step.close': 'Die Zahlen liegen nah beieinander. Zähle von {s} bis {m} hoch.',
    'num.sub100.cross.step.together': 'Zusammen: {eq}',
    'num.sub100.cross.step.distance':
      'Gesucht ist, wie viel du wegnehmen musst, damit {r} übrig bleibt. Das ist der Abstand von {r} bis {m}. Zähle hoch.',
    'num.sub100.cross.step.inverse': 'Die Umkehraufgabe hilft: {task} heisst {inverse}.',
    'num.sub100.cross.step.add-tens': 'Addiere zuerst die Zehner: {eq}',
    'num.sub100.cross.step.add-ones': 'Dann die Einer: {eq}',
    'num.sub100.cross.hint.to-ten': 'Geh zuerst bis zum Zehner.',
    'num.sub100.cross.hint.from-ten': 'Denk an {fact}.',
    'num.sub100.cross.hint.rest': '{eq}. Wie viele musst du dann noch wegnehmen?',
    'num.sub100.cross.hint.tens-first': 'Nimm zuerst die Zehner weg.',
    'num.sub100.cross.hint.tens': 'Wie viel ist {expr}?',
    'num.sub100.cross.hint.ones':
      '{expr}: Geh zuerst bis {ten}. Wie viele musst du dann noch wegnehmen?',
    'num.sub100.cross.hint.almost': '{s} ist fast {round}.',
    'num.sub100.cross.hint.too-much': 'Rechne zuerst {expr}. Wie viel hast du zu viel weggenommen?',
    'num.sub100.cross.hint.count-up':
      'Zähle von {from} bis {to} hoch: zuerst bis zum nächsten Zehner.',
    'num.sub100.cross.hint.count-up-rest':
      '{jump, plural, one {Von {from} bis {next} ist es #.} other {Von {from} bis {next} sind es #.}} Wie weit ist es dann noch bis {to}?',
    'num.sub100.cross.hint.inverse': 'Denk an die Umkehraufgabe: Plus macht Minus rückgängig.',
    'num.sub100.cross.hint.add': 'Rechne {expr}.',
    'num.sub100.cross.feedback.smaller-from-larger':
      'Bei den Einern geht {ones} nicht. Hast du {turned} gerechnet? Prüfe die Grösse: {task} ist weniger als {eq}.',
    'num.sub100.cross.feedback.ten-not-reduced':
      'Du hast einen Zehner in 10 Einer getauscht: {eq}. Dann {tens, plural, one {bleibt nur noch # Zehner} other {bleiben nur noch # Zehner}}.',
    'num.sub100.cross.feedback.count-back':
      'Beim Rückwärtszählen zählst du die Sprünge, nicht die Startzahl. Sicherer geht es über den Zehner.',
    'num.sub100.cross.feedback.compensate':
      'Du hast {round} statt {s} weggenommen, also {k} zu viel. Gib {k} zurück, statt nochmals {k} wegzunehmen.',
    'num.sub100.cross.lesson.explain':
      'Start bei 63. Nimm zuerst die 2 Zehner weg: Spring 20 zurück auf 43. Jetzt nimm 7 weg. Mit 3 kommst du auf 40. Es bleiben noch 4: von 40 zurück auf 36. Also ist {eq}.',
  },
  'fr-CH': {
    'num.sub100.cross.prompt.missing-second': `Complète${NBSP}: {eq}`,
    'num.sub100.cross.prompt.missing-second.spoken': `{m} moins combien font {r}${NNBSP}?`,
    'num.sub100.cross.prompt.missing-first': `Complète${NBSP}: {eq}`,
    'num.sub100.cross.prompt.missing-first.spoken': `Combien moins {s} font {r}${NNBSP}?`,
    'num.sub100.cross.step.result': `Résultat${NBSP}: {result}. Vérification${NBSP}: {check}`,
    'num.sub100.cross.step.jump': `De {from} à {to}${NBSP}: {eq}`,
    'num.sub100.cross.step.from-ten': `Depuis la dizaine entière${NBSP}: {fact}, donc {eq}.`,
    'num.sub100.cross.step.split-ones':
      'Décompose {s} en {u} et {rest}. Ainsi, tu arrives d’abord juste à {ten}.',
    'num.sub100.cross.step.via-ten': '{first}, puis {second}.',
    'num.sub100.cross.step.ones': `Enlève maintenant les unités${NBSP}: {eq}`,
    'num.sub100.cross.step.tens': `Décompose {s} en {tens} et {v}. Enlève d’abord les dizaines${NBSP}: {eq}`,
    'num.sub100.cross.step.almost': `{s}, c’est presque {round}. Enlève d’abord {round}${NBSP}: {eq}`,
    'num.sub100.cross.step.give-back': `Tu as enlevé {k} de trop. Rajoute {k}${NBSP}: {eq}`,
    'num.sub100.cross.step.close': 'Les nombres sont proches. Compte de {s} jusqu’à {m}.',
    'num.sub100.cross.step.together': `Au total${NBSP}: {eq}`,
    'num.sub100.cross.step.distance':
      'On cherche combien il faut enlever pour qu’il reste {r}. C’est l’écart entre {r} et {m}. Compte en avançant.',
    'num.sub100.cross.step.inverse': `Le calcul inverse aide${NBSP}: {task} veut dire {inverse}.`,
    'num.sub100.cross.step.add-tens': `Additionne d’abord les dizaines${NBSP}: {eq}`,
    'num.sub100.cross.step.add-ones': `Puis les unités${NBSP}: {eq}`,
    'num.sub100.cross.hint.to-ten': 'Va d’abord jusqu’à la dizaine.',
    'num.sub100.cross.hint.from-ten': 'Pense à {fact}.',
    'num.sub100.cross.hint.rest': `{eq}. Combien dois-tu encore enlever${NNBSP}?`,
    'num.sub100.cross.hint.tens-first': 'Enlève d’abord les dizaines.',
    'num.sub100.cross.hint.tens': `Combien font {expr}${NNBSP}?`,
    'num.sub100.cross.hint.ones': `{expr}${NBSP}: va d’abord jusqu’à {ten}. Combien dois-tu encore enlever${NNBSP}?`,
    'num.sub100.cross.hint.almost': '{s}, c’est presque {round}.',
    'num.sub100.cross.hint.too-much': `Calcule d’abord {expr}. Combien as-tu enlevé de trop${NNBSP}?`,
    'num.sub100.cross.hint.count-up': `Compte de {from} jusqu’à {to}${NBSP}: d’abord jusqu’à la prochaine dizaine.`,
    'num.sub100.cross.hint.count-up-rest': `De {from} à {next}, il y a {jump}. Combien reste-t-il jusqu’à {to}${NNBSP}?`,
    'num.sub100.cross.hint.inverse': `Pense au calcul inverse${NBSP}: l’addition défait la soustraction.`,
    'num.sub100.cross.hint.add': 'Calcule {expr}.',
    'num.sub100.cross.feedback.smaller-from-larger': `Aux unités, {ones} ne va pas. As-tu calculé {turned}${NNBSP}? Vérifie l’ordre de grandeur${NBSP}: {task} est plus petit que {eq}.`,
    'num.sub100.cross.feedback.ten-not-reduced': `Tu as échangé une dizaine contre 10 unités${NBSP}: {eq}. Il ne reste donc que {tens, plural, one {# dizaine} other {# dizaines}}.`,
    'num.sub100.cross.feedback.count-back':
      'En comptant à rebours, compte les sauts, pas le nombre de départ. C’est plus sûr de passer par la dizaine.',
    'num.sub100.cross.feedback.compensate':
      'Tu as enlevé {round} au lieu de {s}, donc {k} de trop. Rajoute {k}, au lieu d’enlever encore {k}.',
    'num.sub100.cross.lesson.explain': `Commence à 63. Enlève d’abord les 2 dizaines${NBSP}: saute de 20 en arrière jusqu’à 43. Enlève maintenant 7. Avec 3, tu arrives à 40. Il en reste encore 4${NBSP}: de 40, recule jusqu’à 36. Donc {eq}.`,
  },
  'it-CH': {
    'num.sub100.cross.prompt.missing-second': 'Completa: {eq}',
    'num.sub100.cross.prompt.missing-second.spoken': '{m} meno quanto fa {r}?',
    'num.sub100.cross.prompt.missing-first': 'Completa: {eq}',
    'num.sub100.cross.prompt.missing-first.spoken': 'Quanto meno {s} fa {r}?',
    'num.sub100.cross.step.result': 'Risultato: {result}. Prova: {check}',
    'num.sub100.cross.step.jump': 'Da {from} a {to}: {eq}',
    'num.sub100.cross.step.from-ten': 'Dalla decina intera: {fact}, quindi {eq}.',
    'num.sub100.cross.step.split-ones':
      'Scomponi {s} in {u} e {rest}. Così arrivi prima esattamente a {ten}.',
    'num.sub100.cross.step.via-ten': '{first}, poi {second}.',
    'num.sub100.cross.step.ones': 'Ora togli le unità: {eq}',
    'num.sub100.cross.step.tens': 'Scomponi {s} in {tens} e {v}. Prima togli le decine: {eq}',
    'num.sub100.cross.step.almost': '{s} è quasi {round}. Prima togli {round}: {eq}',
    'num.sub100.cross.step.give-back': 'Hai tolto {k} di troppo. Rimetti {k}: {eq}',
    'num.sub100.cross.step.close': 'I numeri sono vicini. Conta da {s} fino a {m}.',
    'num.sub100.cross.step.together': 'In tutto: {eq}',
    'num.sub100.cross.step.distance':
      'Si cerca quanto bisogna togliere perché resti {r}. È la distanza da {r} a {m}. Conta in avanti.',
    'num.sub100.cross.step.inverse': 'L’operazione inversa aiuta: {task} significa {inverse}.',
    'num.sub100.cross.step.add-tens': 'Prima addiziona le decine: {eq}',
    'num.sub100.cross.step.add-ones': 'Poi le unità: {eq}',
    'num.sub100.cross.hint.to-ten': 'Prima arriva alla decina.',
    'num.sub100.cross.hint.from-ten': 'Pensa a {fact}.',
    'num.sub100.cross.hint.rest': '{eq}. Quanto devi ancora togliere?',
    'num.sub100.cross.hint.tens-first': 'Prima togli le decine.',
    'num.sub100.cross.hint.tens': 'Quanto fa {expr}?',
    'num.sub100.cross.hint.ones': '{expr}: prima arriva a {ten}. Quanto devi ancora togliere?',
    'num.sub100.cross.hint.almost': '{s} è quasi {round}.',
    'num.sub100.cross.hint.too-much': 'Prima calcola {expr}. Quanto hai tolto di troppo?',
    'num.sub100.cross.hint.count-up':
      'Conta da {from} fino a {to}: prima fino alla prossima decina.',
    'num.sub100.cross.hint.count-up-rest':
      '{jump, plural, one {Da {from} a {next} c’è #.} other {Da {from} a {next} ci sono #.}} Quanto manca ancora fino a {to}?',
    'num.sub100.cross.hint.inverse':
      'Pensa all’operazione inversa: l’addizione annulla la sottrazione.',
    'num.sub100.cross.hint.add': 'Calcola {expr}.',
    'num.sub100.cross.feedback.smaller-from-larger':
      'Alle unità {ones} non si può fare. Hai calcolato {turned}? Controlla la grandezza: {task} è meno di {eq}.',
    'num.sub100.cross.feedback.ten-not-reduced':
      'Hai cambiato una decina in 10 unità: {eq}. Allora {tens, plural, one {resta solo # decina} other {restano solo # decine}}.',
    'num.sub100.cross.feedback.count-back':
      'Contando all’indietro conta i salti, non il numero di partenza. È più sicuro passare per la decina.',
    'num.sub100.cross.feedback.compensate':
      'Hai tolto {round} invece di {s}, quindi {k} di troppo. Rimetti {k}, invece di togliere ancora {k}.',
    'num.sub100.cross.lesson.explain':
      'Parti da 63. Prima togli le 2 decine: salta indietro di 20 fino a 43. Ora togli 7. Con 3 arrivi a 40. Ne restano ancora 4: da 40 indietro fino a 36. Quindi {eq}.',
  },
  en: {
    'num.sub100.cross.prompt.missing-second': 'Find the missing number: {eq}',
    'num.sub100.cross.prompt.missing-second.spoken': '{m} minus what makes {r}?',
    'num.sub100.cross.prompt.missing-first': 'Find the missing number: {eq}',
    'num.sub100.cross.prompt.missing-first.spoken': 'What minus {s} makes {r}?',
    'num.sub100.cross.step.result': 'Result: {result}. Check: {check}',
    'num.sub100.cross.step.jump': 'From {from} to {to}: {eq}',
    'num.sub100.cross.step.from-ten': 'From a whole ten: {fact}, so {eq}.',
    'num.sub100.cross.step.split-ones':
      'Split {s} into {u} and {rest}. That takes you exactly to {ten} first.',
    'num.sub100.cross.step.via-ten': '{first}, then {second}.',
    'num.sub100.cross.step.ones': 'Now take away the ones: {eq}',
    'num.sub100.cross.step.tens': 'Split {s} into {tens} and {v}. Take away the tens first: {eq}',
    'num.sub100.cross.step.almost': '{s} is almost {round}. Take away {round} first: {eq}',
    'num.sub100.cross.step.give-back': 'You took away {k} too many. Give {k} back: {eq}',
    'num.sub100.cross.step.close': 'The numbers are close together. Count up from {s} to {m}.',
    'num.sub100.cross.step.together': 'Together: {eq}',
    'num.sub100.cross.step.distance':
      'You are looking for how much to take away so that {r} is left. That is the distance from {r} to {m}. Count up.',
    'num.sub100.cross.step.inverse': 'The inverse task helps: {task} means {inverse}.',
    'num.sub100.cross.step.add-tens': 'Add the tens first: {eq}',
    'num.sub100.cross.step.add-ones': 'Then the ones: {eq}',
    'num.sub100.cross.hint.to-ten': 'Go down to the ten first.',
    'num.sub100.cross.hint.from-ten': 'Think of {fact}.',
    'num.sub100.cross.hint.rest': '{eq}. How many do you still have to take away?',
    'num.sub100.cross.hint.tens-first': 'Take away the tens first.',
    'num.sub100.cross.hint.tens': 'What is {expr}?',
    'num.sub100.cross.hint.ones':
      '{expr}: go down to {ten} first. How many do you still have to take away?',
    'num.sub100.cross.hint.almost': '{s} is almost {round}.',
    'num.sub100.cross.hint.too-much': 'Work out {expr} first. How many too many did you take away?',
    'num.sub100.cross.hint.count-up': 'Count up from {from} to {to}: to the next ten first.',
    'num.sub100.cross.hint.count-up-rest':
      'From {from} to {next} is {jump}. How far is it from there to {to}?',
    'num.sub100.cross.hint.inverse': 'Think of the inverse task: adding undoes subtracting.',
    'num.sub100.cross.hint.add': 'Work out {expr}.',
    'num.sub100.cross.feedback.smaller-from-larger':
      'In the ones, {ones} does not work. Did you work out {turned}? Check the size: {task} is less than {eq}.',
    'num.sub100.cross.feedback.ten-not-reduced':
      'You changed one ten into 10 ones: {eq}. So only {tens, plural, one {# ten is} other {# tens are}} left.',
    'num.sub100.cross.feedback.count-back':
      'When you count back, count the jumps, not the start number. Going through the ten is safer.',
    'num.sub100.cross.feedback.compensate':
      'You took away {round} instead of {s}, so {k} too many. Give {k} back instead of taking away {k} more.',
    'num.sub100.cross.lesson.explain':
      'Start at 63. First take away the 2 tens: jump back 20 to 43. Now take away 7. With 3 you get down to 40. 4 are still left: from 40 back to 36. So {eq}.',
  },
  rm: {
    'num.sub100.cross.prompt.missing-second': 'Cumpletta: {eq}',
    'num.sub100.cross.prompt.missing-second.spoken': '{m} minus quant dat {r}?',
    'num.sub100.cross.prompt.missing-first': 'Cumpletta: {eq}',
    'num.sub100.cross.prompt.missing-first.spoken': 'Quant minus {s} dat {r}?',
    'num.sub100.cross.step.result': 'Resultat: {result}. Cumprova: {check}',
    'num.sub100.cross.step.jump': 'Da {from} fin {to}: {eq}',
    'num.sub100.cross.step.from-ten': 'Da la dieschina entira: {fact}, pia {eq}.',
    'num.sub100.cross.step.split-ones':
      'Decumpona {s} en {u} e {rest}. Uschia arrivas ti l’emprim exact sin {ten}.',
    'num.sub100.cross.step.via-ten': '{first}, lura {second}.',
    'num.sub100.cross.step.ones': 'Prenda ussa davent las unitads: {eq}',
    'num.sub100.cross.step.tens':
      'Decumpona {s} en {tens} e {v}. Prenda l’emprim davent las dieschinas: {eq}',
    'num.sub100.cross.step.almost': '{s} è quasi {round}. Prenda l’emprim davent {round}: {eq}',
    'num.sub100.cross.step.give-back': 'Ti has prendì davent {k} memia bler. Dà enavos {k}: {eq}',
    'num.sub100.cross.step.close': 'Ils dumbers èn datiers in da l’auter. Dumbra da {s} fin {m}.',
    'num.sub100.cross.step.together': 'Ensemen: {eq}',
    'num.sub100.cross.step.distance':
      'Ti tschertgas quant che ti stos prender davent, per che {r} restia. Quai è la distanza da {r} fin {m}. Dumbra vinavant.',
    'num.sub100.cross.step.inverse': 'L’operaziun inversa gida: {task} vul dir {inverse}.',
    'num.sub100.cross.step.add-tens': 'Fa l’emprim plus cun las dieschinas: {eq}',
    'num.sub100.cross.step.add-ones': 'Lura cun las unitads: {eq}',
    'num.sub100.cross.hint.to-ten': 'Va l’emprim fin la dieschina.',
    'num.sub100.cross.hint.from-ten': 'Pensa a {fact}.',
    'num.sub100.cross.hint.rest': '{eq}. Quant stos ti anc prender davent?',
    'num.sub100.cross.hint.tens-first': 'Prenda l’emprim davent las dieschinas.',
    'num.sub100.cross.hint.tens': 'Quant fa {expr}?',
    'num.sub100.cross.hint.ones':
      '{expr}: va l’emprim fin {ten}. Quant stos ti anc prender davent?',
    'num.sub100.cross.hint.almost': '{s} è quasi {round}.',
    'num.sub100.cross.hint.too-much':
      'Quinta l’emprim {expr}. Quant has ti prendì davent memia bler?',
    'num.sub100.cross.hint.count-up':
      'Dumbra da {from} fin {to}: l’emprim fin la proxima dieschina.',
    'num.sub100.cross.hint.count-up-rest':
      '{jump, plural, one {Da {from} fin {next} è quai #.} other {Da {from} fin {next} èn quai #.}} Quant manca anc fin {to}?',
    'num.sub100.cross.hint.inverse':
      'Pensa a l’operaziun inversa: l’adiziun è il cuntrari da la subtracziun.',
    'num.sub100.cross.hint.add': 'Quinta {expr}.',
    'num.sub100.cross.feedback.smaller-from-larger':
      'Tar las unitads na va {ones} betg. Has ti quintà {turned}? Controllescha la grondezza: {task} è pli pitschen che {eq}.',
    'num.sub100.cross.feedback.ten-not-reduced':
      'Ti has barattà ina dieschina en 10 unitads: {eq}. Pia {tens, plural, one {resta mo pli # dieschina} other {restan mo pli # dieschinas}}.',
    'num.sub100.cross.feedback.count-back':
      'Cun dumbrar enavos dumbras ti ils sigls, betg il dumber da partenza. Pli segir èsi da passar tras la dieschina.',
    'num.sub100.cross.feedback.compensate':
      'Ti has prendì davent {round} empè da {s}, pia {k} memia bler. Dà enavos {k} empè da prender davent anc {k}.',
    'num.sub100.cross.lesson.explain':
      'Cumenza tar 63. Prenda l’emprim davent las 2 dieschinas: siglia 20 enavos sin 43. Prenda ussa davent 7. Cun 3 arrivas ti sin 40. I restan anc 4: da 40 enavos sin 36. Pia {eq}.',
  },
}
