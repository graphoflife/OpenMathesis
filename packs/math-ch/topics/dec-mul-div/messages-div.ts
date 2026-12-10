/** Messages of dec.div.basic. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const divMessages: Messages = {
  'de-CH': {
    'dec.div.prompt.fit': 'Wie oft passt {b} in {a}? Rechne {expr}.',
    'dec.div.prompt.price': `{g}${NBSP}g Käse kosten {price}. Wie viel kosten 100${NBSP}g?`,
    'dec.div.prompt.story':
      '{story, select, cups {Ein Krug enthält {a} Saft. Ein Becher fasst {b}. Wie viele Becher kannst du füllen?} other {Ein Band ist {a} lang. Du schneidest Stücke von {b} ab. Wie viele Stücke gibt es?}}',
    'dec.div.step.fit':
      '{expr} heisst: Wie oft passt {b} in {a}? Zähle die Sprünge auf dem Zahlenstrahl.',
    'dec.div.step.per-one': 'In 1 passt {b} genau {k}-mal, also in {a}: {eq}.',
    'dec.div.step.price': `{g}${NBSP}g sind {b}-mal 100${NBSP}g. Teile den Preis durch {b}: {expr}.`,
    'dec.div.step.story': 'Wie oft passt {b} in {a}? Rechne {expr}.',
    'dec.div.step.expand':
      'Multipliziere beide Zahlen mit {f}, dann ist der Divisor ganz. Das Ergebnis bleibt gleich: {eq}.',
    'dec.div.step.inner': 'Rechne: {eq}.',
    'dec.div.step.check': 'Probe: {eq}.',
    'dec.div.step.price-result': `100${NBSP}g kosten {price}.`,
    'dec.div.step.story-result':
      '{story, select, cups {Du kannst {q} Becher füllen.} other {Es gibt {q} Stücke.}}',
    'dec.div.hint.fit': 'Wie oft passt {b} in 1? Und wie oft in {a}?',
    'dec.div.hint.more': 'Teilst du durch eine Zahl kleiner als 1, wird das Ergebnis grösser.',
    'dec.div.hint.price': `{g}${NBSP}g sind {b}-mal 100${NBSP}g. Teile den Preis durch {b}.`,
    'dec.div.hint.story': 'Frage: Wie oft passt das eine ins andere? Das ist eine Division.',
    'dec.div.hint.expand':
      'Multipliziere beide Zahlen mit 10 oder 100, bis der Divisor ganz ist. Das Ergebnis bleibt gleich.',
    'dec.div.hint.check': 'Probe: Dein Ergebnis mal {b} muss {a} geben.',
    'dec.div.feedback.one-side-expanded':
      'Du hast nur den Divisor mit {f} multipliziert. Multipliziere auch {a} mit {f}: {eq}.',
    'dec.div.feedback.makes-smaller':
      'Du hast multipliziert. {expr} heisst: Wie oft passt {b} in {a}? Weil {b} kleiner als 1 ist, ist das Ergebnis grösser als {a}.',
    'dec.div.feedback.multiplied':
      'Du hast multipliziert statt geteilt. Rechne {expr}: Mach zuerst den Divisor ganz.',
    'dec.div.feedback.places-as-mul':
      'Dezimalstellen zählst du nur beim Multiplizieren zusammen. Probe: {check}, nicht {a}. Mach zuerst den Divisor ganz.',
  },
  'fr-CH': {
    'dec.div.prompt.fit': `Combien de fois {b} entre-t-il dans {a}${NNBSP}? Calcule {expr}.`,
    'dec.div.prompt.price': `{g}${NBSP}g de fromage coûtent {price}. Combien coûtent 100${NBSP}g${NNBSP}?`,
    'dec.div.prompt.story': `{story, select, cups {Une cruche contient {a} de jus. Un gobelet contient {b}. Combien de gobelets peux-tu remplir${NNBSP}?} other {Un ruban mesure {a}. Tu coupes des morceaux de {b}. Combien de morceaux obtiens-tu${NNBSP}?}}`,
    'dec.div.step.fit': `{expr} veut dire${NBSP}: combien de fois {b} entre-t-il dans {a}${NNBSP}? Compte les sauts sur la droite numérique.`,
    'dec.div.step.per-one': `{b} entre exactement {k} fois dans 1, donc dans {a}${NBSP}: {eq}.`,
    'dec.div.step.price': `{g}${NBSP}g, c’est {b} fois 100${NBSP}g. Divise le prix par {b}${NBSP}: {expr}.`,
    'dec.div.step.story': `Combien de fois {b} entre-t-il dans {a}${NNBSP}? Calcule {expr}.`,
    'dec.div.step.expand': `Multiplie les deux nombres par {f}, alors le diviseur est entier. Le résultat ne change pas${NBSP}: {eq}.`,
    'dec.div.step.inner': `Calcule${NBSP}: {eq}.`,
    'dec.div.step.check': `Preuve${NBSP}: {eq}.`,
    'dec.div.step.price-result': `100${NBSP}g coûtent {price}.`,
    'dec.div.step.story-result':
      '{story, select, cups {Tu peux remplir {q} gobelets.} other {Tu obtiens {q} morceaux.}}',
    'dec.div.hint.fit': `Combien de fois {b} entre-t-il dans 1${NNBSP}? Et dans {a}${NNBSP}?`,
    'dec.div.hint.more':
      'Si tu divises par un nombre plus petit que 1, le résultat devient plus grand.',
    'dec.div.hint.price': `{g}${NBSP}g, c’est {b} fois 100${NBSP}g. Divise le prix par {b}.`,
    'dec.div.hint.story': `Demande-toi${NBSP}: combien de fois l’un entre-t-il dans l’autre${NNBSP}? C’est une division.`,
    'dec.div.hint.expand':
      'Multiplie les deux nombres par 10 ou 100 jusqu’à ce que le diviseur soit entier. Le résultat ne change pas.',
    'dec.div.hint.check': `Preuve${NBSP}: ton résultat fois {b} doit donner {a}.`,
    'dec.div.feedback.one-side-expanded': `Tu as multiplié seulement le diviseur par {f}. Multiplie aussi {a} par {f}${NBSP}: {eq}.`,
    'dec.div.feedback.makes-smaller': `Tu as multiplié. {expr} veut dire${NBSP}: combien de fois {b} entre-t-il dans {a}${NNBSP}? Comme {b} est plus petit que 1, le résultat est plus grand que {a}.`,
    'dec.div.feedback.multiplied': `Tu as multiplié au lieu de diviser. Calcule {expr}${NBSP}: rends d’abord le diviseur entier.`,
    'dec.div.feedback.places-as-mul': `Tu additionnes les chiffres après la virgule seulement quand tu multiplies. Preuve${NBSP}: {check}, pas {a}. Rends d’abord le diviseur entier.`,
  },
  'it-CH': {
    'dec.div.prompt.fit': 'Quante volte {b} sta in {a}? Calcola {expr}.',
    'dec.div.prompt.price': `{g}${NBSP}g di formaggio costano {price}. Quanto costano 100${NBSP}g?`,
    'dec.div.prompt.story':
      '{story, select, cups {Una caraffa contiene {a} di succo. Un bicchiere contiene {b}. Quanti bicchieri puoi riempire?} other {Un nastro è lungo {a}. Tagli pezzi da {b}. Quanti pezzi ottieni?}}',
    'dec.div.step.fit':
      '{expr} significa: quante volte {b} sta in {a}? Conta i salti sulla retta numerica.',
    'dec.div.step.per-one': '{b} sta esattamente {k} volte in 1, quindi in {a}: {eq}.',
    'dec.div.step.price': `{g}${NBSP}g sono {b} volte 100${NBSP}g. Dividi il prezzo per {b}: {expr}.`,
    'dec.div.step.story': 'Quante volte {b} sta in {a}? Calcola {expr}.',
    'dec.div.step.expand':
      'Moltiplica entrambi i numeri per {f}, così il divisore è intero. Il risultato non cambia: {eq}.',
    'dec.div.step.inner': 'Calcola: {eq}.',
    'dec.div.step.check': 'Prova: {eq}.',
    'dec.div.step.price-result': `100${NBSP}g costano {price}.`,
    'dec.div.step.story-result':
      '{story, select, cups {Puoi riempire {q} bicchieri.} other {Ottieni {q} pezzi.}}',
    'dec.div.hint.fit': 'Quante volte {b} sta in 1? E quante volte in {a}?',
    'dec.div.hint.more': 'Se dividi per un numero minore di 1, il risultato diventa più grande.',
    'dec.div.hint.price': `{g}${NBSP}g sono {b} volte 100${NBSP}g. Dividi il prezzo per {b}.`,
    'dec.div.hint.story': 'Chiediti: quante volte l’uno sta nell’altro? È una divisione.',
    'dec.div.hint.expand':
      'Moltiplica entrambi i numeri per 10 o 100 finché il divisore è intero. Il risultato non cambia.',
    'dec.div.hint.check': 'Prova: il tuo risultato per {b} deve dare {a}.',
    'dec.div.feedback.one-side-expanded':
      'Hai moltiplicato per {f} solo il divisore. Moltiplica per {f} anche {a}: {eq}.',
    'dec.div.feedback.makes-smaller':
      'Hai moltiplicato. {expr} significa: quante volte {b} sta in {a}? Siccome {b} è minore di 1, il risultato è maggiore di {a}.',
    'dec.div.feedback.multiplied':
      'Hai moltiplicato invece di dividere. Calcola {expr}: prima rendi intero il divisore.',
    'dec.div.feedback.places-as-mul':
      'Le cifre decimali si sommano solo quando moltiplichi. Prova: {check}, non {a}. Prima rendi intero il divisore.',
  },
  en: {
    'dec.div.prompt.fit': 'How often does {b} fit into {a}? Work out {expr}.',
    'dec.div.prompt.price': `{g}${NBSP}g of cheese cost {price}. How much do 100${NBSP}g cost?`,
    'dec.div.prompt.story':
      '{story, select, cups {A jug holds {a} of juice. A cup holds {b}. How many cups can you fill?} other {A ribbon is {a} long. You cut pieces of {b}. How many pieces do you get?}}',
    'dec.div.step.fit':
      '{expr} means: how often does {b} fit into {a}? Count the jumps on the number line.',
    'dec.div.step.per-one': '{b} fits exactly {k} times into 1, so into {a}: {eq}.',
    'dec.div.step.price': `{g}${NBSP}g is {b} times 100${NBSP}g. Divide the price by {b}: {expr}.`,
    'dec.div.step.story': 'How often does {b} fit into {a}? Work out {expr}.',
    'dec.div.step.expand':
      'Multiply both numbers by {f}, then the divisor is whole. The result stays the same: {eq}.',
    'dec.div.step.inner': 'Work out: {eq}.',
    'dec.div.step.check': 'Check: {eq}.',
    'dec.div.step.price-result': `100${NBSP}g cost {price}.`,
    'dec.div.step.story-result':
      '{story, select, cups {You can fill {q} cups.} other {You get {q} pieces.}}',
    'dec.div.hint.fit': 'How often does {b} fit into 1? And into {a}?',
    'dec.div.hint.more': 'If you divide by a number less than 1, the result gets bigger.',
    'dec.div.hint.price': `{g}${NBSP}g is {b} times 100${NBSP}g. Divide the price by {b}.`,
    'dec.div.hint.story': 'Ask: how often does one fit into the other? That is a division.',
    'dec.div.hint.expand':
      'Multiply both numbers by 10 or 100 until the divisor is whole. The result stays the same.',
    'dec.div.hint.check': 'Check: your result times {b} must give {a}.',
    'dec.div.feedback.one-side-expanded':
      'You only multiplied the divisor by {f}. Multiply {a} by {f} as well: {eq}.',
    'dec.div.feedback.makes-smaller':
      'You multiplied. {expr} means: how often does {b} fit into {a}? Because {b} is less than 1, the result is more than {a}.',
    'dec.div.feedback.multiplied':
      'You multiplied instead of dividing. Work out {expr}: make the divisor whole first.',
    'dec.div.feedback.places-as-mul':
      'You add up decimal places only when you multiply. Check: {check}, not {a}. Make the divisor whole first.',
  },
  rm: {
    'dec.div.prompt.fit': 'Quantas giadas ha {b} plaz en {a}? Quinta {expr}.',
    'dec.div.prompt.price': `{g}${NBSP}g chaschiel custan {price}. Quant custan 100${NBSP}g?`,
    'dec.div.prompt.story':
      '{story, select, cups {Ina channa cuntegna {a} suc. In bitger tegna {b}. Quants bitgers pos ti emplenir?} other {In bindel è {a} lung. Ti tagls tocs da {b}. Quants tocs dat quai?}}',
    'dec.div.step.fit':
      '{expr} vul dir: quantas giadas ha {b} plaz en {a}? Dumbra ils sigls sin la lingia da dumbers.',
    'dec.div.step.per-one': 'En 1 ha {b} plaz exactamain {k} giadas, pia en {a}: {eq}.',
    'dec.div.step.price': `{g}${NBSP}g èn {b} giadas 100${NBSP}g. Divida il pretsch tras {b}: {expr}.`,
    'dec.div.step.story': 'Quantas giadas ha {b} plaz en {a}? Quinta {expr}.',
    'dec.div.step.expand':
      'Multiplitgescha omadus dumbers cun {f}, lura è il divisur entir. Il resultat resta il medem: {eq}.',
    'dec.div.step.inner': 'Quinta: {eq}.',
    'dec.div.step.check': 'Controlla: {eq}.',
    'dec.div.step.price-result': `100${NBSP}g custan {price}.`,
    'dec.div.step.story-result':
      '{story, select, cups {Ti pos emplenir {q} bitgers.} other {I dat {q} tocs.}}',
    'dec.div.hint.fit': 'Quantas giadas ha {b} plaz en 1? E quantas giadas en {a}?',
    'dec.div.hint.more':
      'Sche ti dividas tras in dumber pli pitschen che 1, daventa il resultat pli grond.',
    'dec.div.hint.price': `{g}${NBSP}g èn {b} giadas 100${NBSP}g. Divida il pretsch tras {b}.`,
    'dec.div.hint.story': 'Dumonda: quantas giadas ha l’in plaz en l’auter? Quai è ina divisiun.',
    'dec.div.hint.expand':
      'Multiplitgescha omadus dumbers cun 10 u 100, fin ch’il divisur è entir. Il resultat resta il medem.',
    'dec.div.hint.check': 'Controlla: tes resultat giadas {b} sto dar {a}.',
    'dec.div.feedback.one-side-expanded':
      'Ti has mo multiplitgà il divisur cun {f}. Multiplitgescha er {a} cun {f}: {eq}.',
    'dec.div.feedback.makes-smaller':
      'Ti has multiplitgà. {expr} vul dir: quantas giadas ha {b} plaz en {a}? Perquai che {b} è pli pitschen che 1, è il resultat pli grond che {a}.',
    'dec.div.feedback.multiplied':
      'Ti has multiplitgà empè da divider. Quinta {expr}: fa l’emprim il divisur entir.',
    'dec.div.feedback.places-as-mul':
      'Las plazzas decimalas dumbras ti ensemen mo cun multiplitgar. Controlla: {check}, betg {a}. Fa l’emprim il divisur entir.',
  },
}
