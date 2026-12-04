/**
 * Messages of the topic term.simplify (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'term.collect.prompt': 'Fasse den Term so weit wie möglich zusammen: {term}',
    'term.collect.step.product': 'Zahlen mal Zahlen, Variablen mal Variablen: {eq}',
    'term.collect.step.sort':
      'Ordne die Summanden nach ihrer Art. Jeder Summand nimmt sein Vorzeichen mit: {term}',
    'term.collect.step.kind':
      'Fasse die Summanden mit {kind} zusammen. Die Zahlen davor ergeben {coef}, also {eq}.',
    'term.collect.step.numbers': 'Fasse die Zahlen zusammen: {eq}',
    'term.collect.step.done':
      'Hier gibt es keine gleichartigen Summanden. Der Term ist schon vollständig zusammengefasst.',
    'term.collect.hint.like':
      'Fasse nur gleichartige Summanden zusammen: gleiche Variablen mit gleichen Hochzahlen. Zahlen ohne Variable gehören zusammen.',
    'term.collect.hint.sign': 'Jeder Summand nimmt das Vorzeichen mit, das direkt vor ihm steht.',
    'term.collect.hint.one': '{v} heisst dasselbe wie {one}.',
    'term.collect.hint.product':
      'Bei einem Produkt rechnest du Zahlen mal Zahlen und Variablen mal Variablen.',
    'term.collect.hint.sorted': 'Nach Art geordnet: {term}',
    'term.collect.feedback.constant-joined':
      'Eine Zahl ohne Variable ist nicht gleichartig wie die Summanden mit {kind}. Die Zahlen bleiben als eigener Summand stehen.',
    'term.collect.feedback.variables-joined':
      'Summanden mit {p} und Summanden mit {q} sind nicht gleichartig, sie bleiben getrennt. Teste mit {pv} und {qv}: Der Term ergibt {right}, dein Ergebnis {wrong}.',
    'term.collect.feedback.minus-to-rest':
      'Das Minus gehört nur zum Summanden direkt dahinter: {term}. Die Summanden danach behalten ihr eigenes Vorzeichen.',
    'term.collect.feedback.hidden-one-dropped':
      '{v} allein heisst {one}. Auch dieser Summand zählt mit.',
    'term.collect.feedback.product-added':
      '{prod} ist ein Produkt. Multipliziere die Zahlen: {eq}.',
    'term.collect.lesson.explain':
      '{x} steht für eine Zahl, die du noch nicht kennst, zum Beispiel den Preis eines Kinobilletts in Franken. Drei Billette kosten {three}, fünf Billette kosten {five}. Zusammen sind es acht Billette: {eq1}. Ein Getränk für {price} Franken ist etwas anderes und bleibt für sich: {eq2}.',
  },
  'fr-CH': {
    'term.collect.prompt': 'Réduis l’expression {term}.',
    'term.collect.step.product': `Multiplie les nombres entre eux et les lettres entre elles${NBSP}: {eq}`,
    'term.collect.step.sort': `Regroupe les termes semblables. Chaque terme garde le signe placé devant lui${NBSP}: {term}`,
    'term.collect.step.kind':
      'Réduis les termes en {kind}. Les coefficients donnent {coef}, donc {eq}.',
    'term.collect.step.numbers': `Calcule avec les nombres${NBSP}: {eq}`,
    'term.collect.step.done':
      'Il n’y a pas de termes semblables. L’expression est déjà complètement réduite.',
    'term.collect.hint.like': `On ne peut réduire que des termes semblables${NBSP}: les mêmes lettres avec les mêmes exposants. Les nombres sans lettre vont ensemble.`,
    'term.collect.hint.sign': 'Chaque terme garde le signe placé juste devant lui.',
    'term.collect.hint.one': '{v} veut dire {one}.',
    'term.collect.hint.product':
      'Dans un produit, multiplie les nombres entre eux et les lettres entre elles.',
    'term.collect.hint.sorted': `Avec les termes semblables regroupés${NBSP}: {term}`,
    'term.collect.feedback.constant-joined':
      'Un nombre sans lettre n’est pas semblable aux termes en {kind}. Les nombres restent un terme à part.',
    'term.collect.feedback.variables-joined': `Les termes en {p} et les termes en {q} ne sont pas semblables, ils restent séparés. Vérifie avec {pv} et {qv}${NBSP}: l’expression vaut {right}, ton résultat {wrong}.`,
    'term.collect.feedback.minus-to-rest': `Le signe moins ne concerne que le terme juste après lui${NBSP}: {term}. Les termes suivants gardent leur propre signe.`,
    'term.collect.feedback.hidden-one-dropped':
      '{v} tout seul veut dire {one}. Ce terme compte aussi.',
    'term.collect.feedback.product-added': `{prod} est un produit. Multiplie les nombres${NBSP}: {eq}.`,
    'term.collect.lesson.explain': `{x} représente un nombre que tu ne connais pas encore, par exemple le prix d’un billet de cinéma en francs. Trois billets coûtent {three}, cinq billets coûtent {five}. Ensemble, cela fait huit billets${NBSP}: {eq1}. Une boisson à {price} francs, c’est autre chose, elle reste à part${NBSP}: {eq2}.`,
  },
  'it-CH': {
    'term.collect.prompt': 'Riduci l’espressione {term}.',
    'term.collect.step.product':
      'Moltiplica i numeri con i numeri e le lettere con le lettere: {eq}',
    'term.collect.step.sort':
      'Raggruppa i termini simili. Ogni termine porta con sé il suo segno: {term}',
    'term.collect.step.kind':
      'Riduci i termini con {kind}. I coefficienti danno {coef}, quindi {eq}.',
    'term.collect.step.numbers': 'Calcola con i numeri: {eq}',
    'term.collect.step.done': 'Non ci sono termini simili. L’espressione è già ridotta del tutto.',
    'term.collect.hint.like':
      'Si possono ridurre solo i termini simili: le stesse lettere con gli stessi esponenti. I numeri senza lettere vanno insieme.',
    'term.collect.hint.sign': 'Ogni termine porta con sé il segno che sta subito davanti.',
    'term.collect.hint.one': '{v} significa {one}.',
    'term.collect.hint.product':
      'In un prodotto moltiplica i numeri con i numeri e le lettere con le lettere.',
    'term.collect.hint.sorted': 'Con i termini simili raggruppati: {term}',
    'term.collect.feedback.constant-joined':
      'Un numero senza lettere non è simile ai termini con {kind}. I numeri restano un termine a parte.',
    'term.collect.feedback.variables-joined':
      'I termini con {p} e i termini con {q} non sono simili, quindi restano separati. Prova con {pv} e {qv}: l’espressione vale {right}, il tuo risultato {wrong}.',
    'term.collect.feedback.minus-to-rest':
      'Il segno meno vale solo per il termine subito dopo: {term}. I termini seguenti tengono il loro segno.',
    'term.collect.feedback.hidden-one-dropped':
      '{v} da solo significa {one}. Anche questo termine conta.',
    'term.collect.feedback.product-added': '{prod} è un prodotto. Moltiplica i numeri: {eq}.',
    'term.collect.lesson.explain':
      '{x} sta per un numero che non conosci ancora, per esempio il prezzo di un biglietto del cinema in franchi. Tre biglietti costano {three}, cinque biglietti costano {five}. Insieme sono otto biglietti: {eq1}. Una bibita da {price} franchi è un’altra cosa e resta a parte: {eq2}.',
  },
  en: {
    'term.collect.prompt': 'Simplify {term} by collecting like terms.',
    'term.collect.step.product': 'Multiply numbers with numbers and letters with letters: {eq}',
    'term.collect.step.sort':
      'Group the like terms. Each term keeps the sign in front of it: {term}',
    'term.collect.step.kind':
      'Collect the terms with {kind}. The numbers in front give {coef}, so {eq}.',
    'term.collect.step.numbers': 'Collect the numbers: {eq}',
    'term.collect.step.done':
      'There are no like terms. The expression is already fully simplified.',
    'term.collect.hint.like':
      'Only like terms can be collected: the same letters with the same powers. Numbers without a letter go together.',
    'term.collect.hint.sign': 'Each term keeps the sign that stands right in front of it.',
    'term.collect.hint.one': '{v} means {one}.',
    'term.collect.hint.product':
      'In a product, multiply numbers with numbers and letters with letters.',
    'term.collect.hint.sorted': 'With the like terms grouped: {term}',
    'term.collect.feedback.constant-joined':
      'A number without a letter is not like the terms with {kind}. The numbers stay a separate term.',
    'term.collect.feedback.variables-joined':
      'Terms with {p} and terms with {q} are not like terms, so they stay apart. Test with {pv} and {qv}: the expression gives {right}, your answer {wrong}.',
    'term.collect.feedback.minus-to-rest':
      'The minus belongs only to the term right after it: {term}. The terms after that keep their own signs.',
    'term.collect.feedback.hidden-one-dropped': '{v} on its own means {one}. This term counts too.',
    'term.collect.feedback.product-added': '{prod} is a product. Multiply the numbers: {eq}.',
    'term.collect.lesson.explain':
      '{x} stands for a number you do not know yet, for example the price of a cinema ticket in francs. Three tickets cost {three}, five tickets cost {five}. Together that is eight tickets: {eq1}. A drink for {price} francs is something else and stays separate: {eq2}.',
  },
  rm: {
    'term.collect.prompt': 'Simplifitgescha il term {term}.',
    'term.collect.step.product':
      'Multiplitgescha ils dumbers cun ils dumbers e las variablas cun las variablas: {eq}',
    'term.collect.step.sort':
      'Rimna ils summands sumegliants. Mintga summand tegna ses segn: {term}',
    'term.collect.step.kind':
      'Resuma ils summands cun {kind}. Ils dumbers davant dattan {coef}, pia {eq}.',
    'term.collect.step.numbers': 'Quinta cun ils dumbers: {eq}',
    'term.collect.step.done':
      'I na dat nagins summands sumegliants. Il term è gia simplifitgà dal tuttafatg.',
    'term.collect.hint.like':
      'Ti pos resumar mo summands sumegliants: las medemas variablas cun las medemas potenzas. Ils dumbers senza variabla tutgan ensemen.',
    'term.collect.hint.sign': 'Mintga summand tegna il segn che stat directamain avant el.',
    'term.collect.hint.one': '{v} munta il medem sco {one}.',
    'term.collect.hint.product':
      'En in product multiplitgeschas ti ils dumbers cun ils dumbers e las variablas cun las variablas.',
    'term.collect.hint.sorted': 'Cun ils summands sumegliants rimnads: {term}',
    'term.collect.feedback.constant-joined':
      'In dumber senza variabla n’è betg sumegliant als summands cun {kind}. Ils dumbers restan in agen summand.',
    'term.collect.feedback.variables-joined':
      'Summands cun {p} e summands cun {q} n’èn betg sumegliants, els restan separads. Emprova cun {pv} e {qv}: il term dat {right}, tes resultat {wrong}.',
    'term.collect.feedback.minus-to-rest':
      'Il minus tutga mo tar il summand directamain suenter: {term}. Ils summands suenter tegnan lur agen segn.',
    'term.collect.feedback.hidden-one-dropped': '{v} sulet munta {one}. Er quest summand quinta.',
    'term.collect.feedback.product-added':
      '{prod} è in product. Multiplitgescha ils dumbers: {eq}.',
    'term.collect.lesson.explain':
      '{x} stat per in dumber che ti na enconuschas anc betg, per exempel il pretsch d’in bigliet da kino en francs. Trais bigliets custan {three}, tschintg bigliets custan {five}. Ensemen èn quai otg bigliets: {eq1}. Ina bavronda per {price} francs è insatge auter e resta per sasez: {eq2}.',
  },
}
