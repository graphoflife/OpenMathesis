/**
 * Messages of eq.fractions (theory.md sections 5, 6 and 8 H). Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const fractionsMessages: Messages = {
  'de-CH': {
    'eq.fractions.step.bracket':
      'Ein Zähler mit zwei Summanden steht wie in einer Klammer: Der Bruchstrich fasst ihn zusammen.',
    'eq.fractions.step.lcd':
      'Die Nenner sind {a} und {b}. Der Hauptnenner ist ihr kleinstes gemeinsames Vielfaches: {L}.',
    'eq.fractions.step.multiply': '{op}, und zwar jeden Summanden. Die Brüche verschwinden: {eq}',
    'eq.fractions.hint.lcd':
      'Suche den Hauptnenner: die kleinste Zahl, die durch jeden Nenner teilbar ist.',
    'eq.fractions.hint.multiply':
      'Multipliziere beide Seiten mit {L}, jeden Summanden, auch die Zahlen ohne Bruch. Ein Zähler mit zwei Summanden wird zur Klammer.',
    'eq.fractions.feedback.whole-not-multiplied':
      'Multipliziere jeden Summanden auf beiden Seiten mit {L}, auch die Zahlen ohne Bruch: {eq}.',
    'eq.fractions.feedback.numerator-bracket-lost':
      'Der Bruchstrich wirkt wie eine Klammer um den Zähler: {frac}. Beide Summanden werden multipliziert.',
    'eq.fractions.feedback.minus-before-fraction':
      'Das Minus vor dem Bruch gilt für den ganzen Zähler. Schreibe zuerst die Klammer: {term}.',
  },
  'fr-CH': {
    'eq.fractions.step.bracket': `Un numérateur à deux termes est comme entre parenthèses${NBSP}: la barre de fraction le regroupe.`,
    'eq.fractions.step.lcd': `Les dénominateurs sont {a} et {b}. Le dénominateur commun est leur plus petit multiple commun${NBSP}: {L}.`,
    'eq.fractions.step.multiply': `{op}, chaque terme. Les fractions disparaissent${NBSP}: {eq}`,
    'eq.fractions.hint.lcd': `Cherche le dénominateur commun${NBSP}: le plus petit nombre divisible par chaque dénominateur.`,
    'eq.fractions.hint.multiply':
      'Multiplie les deux membres par {L}, chaque terme, aussi les nombres sans fraction. Un numérateur à deux termes devient une parenthèse.',
    'eq.fractions.feedback.whole-not-multiplied': `Multiplie chaque terme des deux membres par {L}, aussi les nombres sans fraction${NBSP}: {eq}.`,
    'eq.fractions.feedback.numerator-bracket-lost': `La barre de fraction agit comme une parenthèse autour du numérateur${NBSP}: {frac}. Les deux termes sont multipliés.`,
    'eq.fractions.feedback.minus-before-fraction': `Le signe moins devant la fraction s’applique à tout le numérateur. Écris d’abord la parenthèse${NBSP}: {term}.`,
  },
  'it-CH': {
    'eq.fractions.step.bracket':
      'Un numeratore con due termini è come tra parentesi: la linea di frazione lo raggruppa.',
    'eq.fractions.step.lcd':
      'I denominatori sono {a} e {b}. Il denominatore comune è il loro minimo comune multiplo: {L}.',
    'eq.fractions.step.multiply': '{op}, ogni termine. Le frazioni spariscono: {eq}',
    'eq.fractions.hint.lcd':
      'Cerca il denominatore comune: il numero più piccolo divisibile per ogni denominatore.',
    'eq.fractions.hint.multiply':
      'Moltiplica entrambi i membri per {L}, ogni termine, anche i numeri senza frazione. Un numeratore con due termini diventa una parentesi.',
    'eq.fractions.feedback.whole-not-multiplied':
      'Moltiplica ogni termine di entrambi i membri per {L}, anche i numeri senza frazione: {eq}.',
    'eq.fractions.feedback.numerator-bracket-lost':
      'La linea di frazione agisce come una parentesi attorno al numeratore: {frac}. Si moltiplicano entrambi i termini.',
    'eq.fractions.feedback.minus-before-fraction':
      'Il segno meno davanti alla frazione vale per tutto il numeratore. Scrivi prima la parentesi: {term}.',
  },
  en: {
    'eq.fractions.step.bracket':
      'A numerator with two terms is like a bracket: the fraction bar holds it together.',
    'eq.fractions.step.lcd':
      'The denominators are {a} and {b}. The common denominator is their least common multiple: {L}.',
    'eq.fractions.step.multiply': '{op}, every term. The fractions disappear: {eq}',
    'eq.fractions.hint.lcd':
      'Find the common denominator: the smallest number that every denominator divides.',
    'eq.fractions.hint.multiply':
      'Multiply both sides by {L}, every term, the numbers without a fraction too. A numerator with two terms becomes a bracket.',
    'eq.fractions.feedback.whole-not-multiplied':
      'Multiply every term on both sides by {L}, the numbers without a fraction too: {eq}.',
    'eq.fractions.feedback.numerator-bracket-lost':
      'The fraction bar acts like a bracket around the numerator: {frac}. Both terms are multiplied.',
    'eq.fractions.feedback.minus-before-fraction':
      'The minus before the fraction applies to the whole numerator. Write the bracket first: {term}.',
  },
  rm: {
    'eq.fractions.step.bracket':
      'In numeratur cun dus summands è sco en ina parantesa: La stritga da fracziun al tegna ensemen.',
    'eq.fractions.step.lcd':
      'Ils numnaders èn {a} e {b}. Il numnader cuminaivel è lur pli pitschen multipel cuminaivel: {L}.',
    'eq.fractions.step.multiply': '{op}, mintga summand. Las fracziuns svaneschan: {eq}',
    'eq.fractions.hint.lcd':
      'Tschertga il numnader cuminaivel: il pli pitschen dumber ch’è divisibel tras mintga numnader.',
    'eq.fractions.hint.multiply':
      'Multiplitgescha omaduas varts cun {L}, mintga summand, era ils dumbers senza fracziun. In numeratur cun dus summands daventa ina parantesa.',
    'eq.fractions.feedback.whole-not-multiplied':
      'Multiplitgescha mintga summand sin omaduas varts cun {L}, era ils dumbers senza fracziun: {eq}.',
    'eq.fractions.feedback.numerator-bracket-lost':
      'La stritga da fracziun agescha sco ina parantesa enturn il numeratur: {frac}. Omadus summands vegnan multiplitgads.',
    'eq.fractions.feedback.minus-before-fraction':
      'Il minus davant la fracziun vala per l’entir numeratur. Scriva l’emprim la parantesa: {term}.',
  },
}
