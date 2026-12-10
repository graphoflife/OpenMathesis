/** Messages of dec.div.whole.basic. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const divWholeMessages: Messages = {
  'de-CH': {
    'dec.divw.prompt.money': '{n} Kinder teilen {total} gerecht. Wie viel bekommt jedes Kind?',
    'dec.divw.prompt.round': 'Berechne {expr}. Runde auf Hundertstel.',
    'dec.divw.prompt.share':
      'Eine Rechnung von {total} wird gleichmässig unter {n} Personen aufgeteilt. Wie viel bezahlt jede Person? Runde auf Rappen.',
    'dec.divw.step.below-one': '{x} ist kleiner als {n}, also ist das Ergebnis kleiner als 1.',
    'dec.divw.step.append': 'Hänge Nullen an, sie ändern die Zahl nicht: {pad}.',
    'dec.divw.step.whole': 'Teile mit ganzen Zahlen: {eq}, also {amount}.',
    'dec.divw.step.rest': 'Teile mit ganzen Zahlen: {eq} Rest {r}. Die Division geht nicht auf.',
    'dec.divw.step.round':
      'Die dritte Stelle nach dem Punkt ist {digit}, also wird {dir, select, up {aufgerundet} other {abgerundet}}: {eq}.',
    'dec.divw.step.round-result': 'Ergebnis: {eq}',
    'dec.divw.step.share-result': 'Jede Person bezahlt {each}.',
    'dec.divw.step.check': 'Probe: {eq}.',
    'dec.divw.step.money-result': 'Jedes Kind bekommt {each}.',
    'dec.divw.hint.units':
      'Rechne in der letzten Stelle: {x} sind {amount}. Teile, dann rechne zurück.',
    'dec.divw.hint.round':
      'Rechne bis zur dritten Stelle nach dem Punkt. Runde dann auf zwei Stellen.',
    'dec.divw.hint.zeros':
      'Wenn die Ziffern ausgehen, hänge Nullen an: {pad}. Dann teilst du weiter.',
    'dec.divw.hint.check': 'Prüfe mit der Umkehraufgabe: Dein Ergebnis mal {n} muss {x} geben.',
    'dec.divw.feedback.point-dropped':
      'Der Punkt fehlt. Prüfe mit der Umkehraufgabe: {check}, das ist viel mehr als {x}.',
    'dec.divw.feedback.zero-dropped':
      'Prüfe mit der Umkehraufgabe: {check}, nicht {x}. Wenn {n} in eine Stelle nicht passt, schreibst du dort eine 0.',
    'dec.divw.feedback.stopped-early':
      'Deine Rechnung hört zu früh auf, wenn die Ziffern ausgehen. Hänge Nullen an und teile weiter: {pad}.',
    'dec.divw.feedback.stopped-early-round':
      'Deine Rechnung hört zu früh auf. Hänge Nullen an, teile bis zur dritten Stelle nach dem Punkt und runde dann.',
  },
  'fr-CH': {
    'dec.divw.prompt.money': `{n} enfants se partagent {total} en parts égales. Combien reçoit chaque enfant${NNBSP}?`,
    'dec.divw.prompt.round': 'Calcule {expr}. Arrondis au centième.',
    'dec.divw.prompt.share': `Une addition de {total} est partagée en parts égales entre {n} personnes. Combien paie chaque personne${NNBSP}? Arrondis au centime.`,
    'dec.divw.step.below-one': '{x} est plus petit que {n}, donc le résultat est plus petit que 1.',
    'dec.divw.step.append': `Ajoute des zéros, ils ne changent pas le nombre${NBSP}: {pad}.`,
    'dec.divw.step.whole': `Divise avec des nombres entiers${NBSP}: {eq}, donc {amount}.`,
    'dec.divw.step.rest': `Divise avec des nombres entiers${NBSP}: {eq} reste {r}. La division ne s’arrête pas.`,
    'dec.divw.step.round': `Le troisième chiffre après la virgule est {digit}, on arrondit donc {dir, select, up {vers le haut} other {vers le bas}}${NBSP}: {eq}.`,
    'dec.divw.step.round-result': `Résultat${NBSP}: {eq}`,
    'dec.divw.step.share-result': 'Chaque personne paie {each}.',
    'dec.divw.step.check': `Vérification${NBSP}: {eq}.`,
    'dec.divw.step.money-result': 'Chaque enfant reçoit {each}.',
    'dec.divw.hint.units': `Compte dans le dernier rang${NBSP}: {x}, ce sont {amount}. Divise, puis reviens au nombre décimal.`,
    'dec.divw.hint.round':
      'Calcule jusqu’au troisième chiffre après la virgule. Arrondis ensuite à deux chiffres.',
    'dec.divw.hint.zeros': `Quand il n’y a plus de chiffres, ajoute des zéros${NBSP}: {pad}. Puis continue à diviser.`,
    'dec.divw.hint.check': `Vérifie avec l’opération inverse${NBSP}: ton résultat fois {n} doit donner {x}.`,
    'dec.divw.feedback.point-dropped': `Il manque la virgule. Vérifie avec l’opération inverse${NBSP}: {check}, c’est beaucoup plus que {x}.`,
    'dec.divw.feedback.zero-dropped': `Vérifie avec l’opération inverse${NBSP}: {check}, et non {x}. Si {n} ne va pas dans un rang, écris-y un 0.`,
    'dec.divw.feedback.stopped-early': `Ton calcul s’arrête trop tôt, quand il n’y a plus de chiffres. Ajoute des zéros et continue à diviser${NBSP}: {pad}.`,
    'dec.divw.feedback.stopped-early-round':
      'Ton calcul s’arrête trop tôt. Ajoute des zéros, divise jusqu’au troisième chiffre après la virgule, puis arrondis.',
  },
  'it-CH': {
    'dec.divw.prompt.money':
      '{n} bambini si dividono {total} in parti uguali. Quanto riceve ogni bambino?',
    'dec.divw.prompt.round': 'Calcola {expr}. Arrotonda al centesimo.',
    'dec.divw.prompt.share':
      'Un conto di {total} viene diviso in parti uguali tra {n} persone. Quanto paga ogni persona? Arrotonda al centesimo.',
    'dec.divw.step.below-one': '{x} è minore di {n}, quindi il risultato è minore di 1.',
    'dec.divw.step.append': 'Aggiungi degli zeri, non cambiano il numero: {pad}.',
    'dec.divw.step.whole': 'Dividi con i numeri interi: {eq}, quindi {amount}.',
    'dec.divw.step.rest': 'Dividi con i numeri interi: {eq} resto {r}. La divisione non finisce.',
    'dec.divw.step.round':
      'La terza cifra dopo la virgola è {digit}, quindi si arrotonda per {dir, select, up {eccesso} other {difetto}}: {eq}.',
    'dec.divw.step.round-result': 'Risultato: {eq}',
    'dec.divw.step.share-result': 'Ogni persona paga {each}.',
    'dec.divw.step.check': 'Prova: {eq}.',
    'dec.divw.step.money-result': 'Ogni bambino riceve {each}.',
    'dec.divw.hint.units':
      'Conta nell’ultima posizione: {x} sono {amount}. Dividi, poi torna al numero decimale.',
    'dec.divw.hint.round':
      'Calcola fino alla terza cifra dopo la virgola. Poi arrotonda a due cifre.',
    'dec.divw.hint.zeros':
      'Quando le cifre finiscono, aggiungi degli zeri: {pad}. Poi continua a dividere.',
    'dec.divw.hint.check':
      'Controlla con l’operazione inversa: il tuo risultato per {n} deve dare {x}.',
    'dec.divw.feedback.point-dropped':
      'Manca la virgola. Controlla con l’operazione inversa: {check}, è molto più di {x}.',
    'dec.divw.feedback.zero-dropped':
      'Controlla con l’operazione inversa: {check}, non {x}. Se {n} non sta in una posizione, scrivi lì uno 0.',
    'dec.divw.feedback.stopped-early':
      'Il tuo calcolo si ferma troppo presto, quando finiscono le cifre. Aggiungi degli zeri e continua a dividere: {pad}.',
    'dec.divw.feedback.stopped-early-round':
      'Il tuo calcolo si ferma troppo presto. Aggiungi degli zeri, dividi fino alla terza cifra dopo la virgola e poi arrotonda.',
  },
  en: {
    'dec.divw.prompt.money': '{n} children share {total} fairly. How much does each child get?',
    'dec.divw.prompt.round': 'Work out {expr}. Round to hundredths.',
    'dec.divw.prompt.share':
      'A bill of {total} is shared equally among {n} people. How much does each person pay? Round to the nearest centime.',
    'dec.divw.step.below-one': '{x} is less than {n}, so the result is less than 1.',
    'dec.divw.step.append': 'Append zeros, they do not change the number: {pad}.',
    'dec.divw.step.whole': 'Divide with whole numbers: {eq}, so {amount}.',
    'dec.divw.step.rest':
      'Divide with whole numbers: {eq} remainder {r}. The division does not end.',
    'dec.divw.step.round':
      'The third digit after the point is {digit}, so you round {dir, select, up {up} other {down}}: {eq}.',
    'dec.divw.step.round-result': 'Result: {eq}',
    'dec.divw.step.share-result': 'Each person pays {each}.',
    'dec.divw.step.check': 'Check: {eq}.',
    'dec.divw.step.money-result': 'Each child gets {each}.',
    'dec.divw.hint.units': 'Count in the last place: {x} is {amount}. Divide, then change back.',
    'dec.divw.hint.round': 'Work to the third digit after the point. Then round to two digits.',
    'dec.divw.hint.zeros': 'When the digits run out, append zeros: {pad}. Then keep dividing.',
    'dec.divw.hint.check': 'Check by multiplying back: your result times {n} must give {x}.',
    'dec.divw.feedback.point-dropped':
      'The point is missing. Check by multiplying back: {check}, which is far more than {x}.',
    'dec.divw.feedback.zero-dropped':
      'Check by multiplying back: {check}, not {x}. If {n} does not fit into a place, write a 0 there.',
    'dec.divw.feedback.stopped-early':
      'Your division stops too early, when the digits run out. Append zeros and keep dividing: {pad}.',
    'dec.divw.feedback.stopped-early-round':
      'Your division stops too early. Append zeros, divide to the third digit after the point, then round.',
  },
  rm: {
    'dec.divw.prompt.money': '{n} uffants partan {total} gistamain. Quant survegn mintga uffant?',
    'dec.divw.prompt.round': 'Quinta {expr}. Arrunda sin tschientavels.',
    'dec.divw.prompt.share':
      'In quint da {total} vegn partì gistamain tranter {n} persunas. Quant paja mintga persuna? Arrunda sin raps.',
    'dec.divw.step.below-one': '{x} è pli pitschen che {n}, pia è il resultat pli pitschen che 1.',
    'dec.divw.step.append': 'Agiunta nullas, ellas na midan betg il dumber: {pad}.',
    'dec.divw.step.whole': 'Divida cun dumbers entirs: {eq}, pia {amount}.',
    'dec.divw.step.rest': 'Divida cun dumbers entirs: {eq} rest {r}. La divisiun na va betg si.',
    'dec.divw.step.round':
      'La terza cifra suenter il punct è {digit}, pia arrundain nus {dir, select, up {si} other {giu}}: {eq}.',
    'dec.divw.step.round-result': 'Resultat: {eq}',
    'dec.divw.step.share-result': 'Mintga persuna paja {each}.',
    'dec.divw.step.check': 'Controlla: {eq}.',
    'dec.divw.step.money-result': 'Mintga uffant survegn {each}.',
    'dec.divw.hint.units':
      'Dumbra en l’ultima posiziun: {x} èn {amount}. Divida e turna lura al dumber decimal.',
    'dec.divw.hint.round':
      'Quinta fin a la terza cifra suenter il punct. Arrunda lura sin duas cifras.',
    'dec.divw.hint.zeros': 'Sche las cifras van ora, agiunta nullas: {pad}. Divida lura vinavant.',
    'dec.divw.hint.check': 'Controlla cun il quint invers: tes resultat giadas {n} sto dar {x}.',
    'dec.divw.feedback.point-dropped':
      'Il punct manca. Controlla cun il quint invers: {check}, quai è bler dapli che {x}.',
    'dec.divw.feedback.zero-dropped':
      'Controlla cun il quint invers: {check}, betg {x}. Sche {n} na va betg en ina posiziun, scriva là in 0.',
    'dec.divw.feedback.stopped-early':
      'Tes quint calla memia baud, cura che las cifras van ora. Agiunta nullas e divida vinavant: {pad}.',
    'dec.divw.feedback.stopped-early-round':
      'Tes quint calla memia baud. Agiunta nullas, divida fin a la terza cifra suenter il punct ed arrunda lura.',
  },
}
