/**
 * Messages of the topic frac.equivalent (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'frac.expand.prompt.num': 'Ergänze den Zähler: {eq}',
    'frac.expand.prompt.num.spoken':
      'Erweitere {f}. Der neue Nenner ist {N}. Wie heisst der neue Zähler?',
    'frac.expand.prompt.den': 'Ergänze den Nenner: {eq}',
    'frac.expand.prompt.den.spoken':
      'Erweitere {f}. Der neue Zähler ist {M}. Wie heisst der neue Nenner?',
    'frac.expand.step.factor': 'Von {from} zu {to}: {eq}. Du erweiterst mit {k}.',
    'frac.expand.step.multiply': 'Multipliziere Zähler und Nenner mit {k}: {eq}',
    'frac.expand.hint.same': 'Zähler und Nenner werden mit derselben Zahl multipliziert.',
    'frac.expand.hint.factor': '{from} mal wie viel gibt {to}?',
    'frac.expand.feedback.den-only':
      'Du hast nur den Nenner verändert. Die Stücke werden kleiner, also braucht es mehr davon: Multipliziere auch den Zähler.',
    'frac.expand.feedback.additive':
      'Beim Erweitern wird multipliziert, nicht addiert. {from} mal wie viel gibt {to}?',
    'frac.expand.lesson.explain':
      'Erweitern heisst: Jedes Stück wird in gleich viele kleinere Stücke geschnitten. Es gibt mehr Stücke, aber es ist gleich viel: {eq}.',

    'frac.reduce.prompt': 'Kürze {f} vollständig.',
    'frac.reduce.step.gcd': 'Der ggT von {n} und {d} ist {g}.',
    'frac.reduce.step.gcd.spoken': 'Der grösste gemeinsame Teiler von {n} und {d} ist {g}.',
    'frac.reduce.step.divide': 'Dividiere Zähler und Nenner durch {g}: {eq}',
    'frac.reduce.hint.divide': 'Suche eine Zahl, durch die du Zähler und Nenner teilen kannst.',
    'frac.reduce.hint.gcd': 'Der grösste gemeinsame Teiler von {n} und {d} ist {g}.',
    'frac.reduce.feedback.one-part-only':
      'Beim Kürzen teilst du Zähler und Nenner durch dieselbe Zahl.',
    'frac.reduce.feedback.cancel-digits':
      'Kürzen heisst teilen, nicht Ziffern streichen. Durch welche Zahl kannst du {n} und {d} teilen?',
    'frac.reduce.lesson.explain':
      'Kürzen ist das Gegenteil: Gleich viele Stücke werden zu einem grösseren Stück zusammengefasst. Es gibt weniger, grössere Stücke: {eq}.',
  },
  'fr-CH': {
    'frac.expand.prompt.num': `Complète le numérateur${NBSP}: {eq}`,
    'frac.expand.prompt.num.spoken': `Amplifie {f}. Le nouveau dénominateur est {N}. Quel est le nouveau numérateur${NNBSP}?`,
    'frac.expand.prompt.den': `Complète le dénominateur${NBSP}: {eq}`,
    'frac.expand.prompt.den.spoken': `Amplifie {f}. Le nouveau numérateur est {M}. Quel est le nouveau dénominateur${NNBSP}?`,
    'frac.expand.step.factor': `De {from} à {to}${NBSP}: {eq}. Tu amplifies par {k}.`,
    'frac.expand.step.multiply': `Multiplie le numérateur et le dénominateur par {k}${NBSP}: {eq}`,
    'frac.expand.hint.same': 'Le numérateur et le dénominateur sont multipliés par le même nombre.',
    'frac.expand.hint.factor': `{from} fois combien font {to}${NNBSP}?`,
    'frac.expand.feedback.den-only': `Tu n’as changé que le dénominateur. Les parts deviennent plus petites, il en faut donc davantage${NBSP}: multiplie aussi le numérateur.`,
    'frac.expand.feedback.additive': `Pour amplifier, on multiplie, on n’additionne pas. {from} fois combien font {to}${NNBSP}?`,
    'frac.expand.lesson.explain': `Amplifier, c’est couper chaque part en un même nombre de parts plus petites. Il y a plus de parts, mais la quantité reste la même${NBSP}: {eq}.`,

    'frac.reduce.prompt': 'Simplifie {f} le plus possible.',
    'frac.reduce.step.gcd': 'Le PGDC de {n} et de {d} est {g}.',
    'frac.reduce.step.gcd.spoken': 'Le plus grand diviseur commun de {n} et de {d} est {g}.',
    'frac.reduce.step.divide': `Divise le numérateur et le dénominateur par {g}${NBSP}: {eq}`,
    'frac.reduce.hint.divide':
      'Cherche un nombre qui divise à la fois le numérateur et le dénominateur.',
    'frac.reduce.hint.gcd': 'Le plus grand diviseur commun de {n} et de {d} est {g}.',
    'frac.reduce.feedback.one-part-only':
      'Pour simplifier, divise le numérateur et le dénominateur par le même nombre.',
    'frac.reduce.feedback.cancel-digits': `Simplifier, c’est diviser, pas barrer des chiffres. Par quel nombre peux-tu diviser {n} et {d}${NNBSP}?`,
    'frac.reduce.lesson.explain': `Simplifier, c’est l’inverse${NBSP}: on regroupe les parts en parts plus grandes. Il y a moins de parts, mais plus grandes${NBSP}: {eq}.`,
  },
  'it-CH': {
    'frac.expand.prompt.num': 'Completa il numeratore: {eq}',
    'frac.expand.prompt.num.spoken':
      'Amplifica {f}. Il nuovo denominatore è {N}. Qual è il nuovo numeratore?',
    'frac.expand.prompt.den': 'Completa il denominatore: {eq}',
    'frac.expand.prompt.den.spoken':
      'Amplifica {f}. Il nuovo numeratore è {M}. Qual è il nuovo denominatore?',
    'frac.expand.step.factor': 'Da {from} a {to}: {eq}. Amplifichi per {k}.',
    'frac.expand.step.multiply': 'Moltiplica numeratore e denominatore per {k}: {eq}',
    'frac.expand.hint.same': 'Numeratore e denominatore vengono moltiplicati per lo stesso numero.',
    'frac.expand.hint.factor': '{from} per quanto fa {to}?',
    'frac.expand.feedback.den-only':
      'Hai cambiato solo il denominatore. Le parti diventano più piccole, quindi ne servono di più: moltiplica anche il numeratore.',
    'frac.expand.feedback.additive':
      'Per amplificare si moltiplica, non si addiziona. {from} per quanto fa {to}?',
    'frac.expand.lesson.explain':
      'Amplificare significa dividere ogni parte in un uguale numero di parti più piccole. Le parti sono di più, ma la quantità resta la stessa: {eq}.',

    'frac.reduce.prompt': 'Semplifica {f} ai minimi termini.',
    'frac.reduce.step.gcd': 'Il MCD di {n} e {d} è {g}.',
    'frac.reduce.step.gcd.spoken': 'Il massimo comune divisore di {n} e {d} è {g}.',
    'frac.reduce.step.divide': 'Dividi numeratore e denominatore per {g}: {eq}',
    'frac.reduce.hint.divide': 'Cerca un numero che divide sia il numeratore sia il denominatore.',
    'frac.reduce.hint.gcd': 'Il massimo comune divisore di {n} e {d} è {g}.',
    'frac.reduce.feedback.one-part-only':
      'Per semplificare dividi numeratore e denominatore per lo stesso numero.',
    'frac.reduce.feedback.cancel-digits':
      'Semplificare vuol dire dividere, non cancellare cifre. Per quale numero puoi dividere {n} e {d}?',
    'frac.reduce.lesson.explain':
      'Semplificare è il contrario: si raggruppano le parti in parti più grandi. Le parti sono di meno, ma più grandi: {eq}.',
  },
  en: {
    'frac.expand.prompt.num': 'Fill in the numerator: {eq}',
    'frac.expand.prompt.num.spoken':
      'Expand {f}. The new denominator is {N}. What is the new numerator?',
    'frac.expand.prompt.den': 'Fill in the denominator: {eq}',
    'frac.expand.prompt.den.spoken':
      'Expand {f}. The new numerator is {M}. What is the new denominator?',
    'frac.expand.step.factor': 'From {from} to {to}: {eq}. You expand by {k}.',
    'frac.expand.step.multiply': 'Multiply the numerator and the denominator by {k}: {eq}',
    'frac.expand.hint.same': 'The numerator and the denominator are multiplied by the same number.',
    'frac.expand.hint.factor': '{from} times what makes {to}?',
    'frac.expand.feedback.den-only':
      'You only changed the denominator. The pieces get smaller, so you need more of them: multiply the numerator too.',
    'frac.expand.feedback.additive':
      'Expanding means multiplying, not adding. {from} times what makes {to}?',
    'frac.expand.lesson.explain':
      'Expanding means cutting every piece into the same number of smaller pieces. There are more pieces, but the amount stays the same: {eq}.',

    'frac.reduce.prompt': 'Reduce {f} to lowest terms.',
    'frac.reduce.step.gcd': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.step.gcd.spoken': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.step.divide': 'Divide the numerator and the denominator by {g}: {eq}',
    'frac.reduce.hint.divide':
      'Look for a number that divides both the numerator and the denominator.',
    'frac.reduce.hint.gcd': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.feedback.one-part-only':
      'To reduce, divide the numerator and the denominator by the same number.',
    'frac.reduce.feedback.cancel-digits':
      'Reducing means dividing, not crossing out digits. Which number divides both {n} and {d}?',
    'frac.reduce.lesson.explain':
      'Reducing is the reverse: pieces are grouped into bigger pieces. There are fewer, bigger pieces: {eq}.',
  },
  rm: {
    'frac.expand.prompt.num': 'Cumpletta il dumbrader: {eq}',
    'frac.expand.prompt.num.spoken': 'Extenda {f}. Il nov numnader è {N}. Tge è il nov dumbrader?',
    'frac.expand.prompt.den': 'Cumpletta il numnader: {eq}',
    'frac.expand.prompt.den.spoken': 'Extenda {f}. Il nov dumbrader è {M}. Tge è il nov numnader?',
    'frac.expand.step.factor': 'Da {from} a {to}: {eq}. Ti extendas cun {k}.',
    'frac.expand.step.multiply': 'Multiplitgescha dumbrader e numnader cun {k}: {eq}',
    'frac.expand.hint.same': 'Dumbrader e numnader vegnan multiplitgads cun il medem dumber.',
    'frac.expand.hint.factor': '{from} giada quant dat {to}?',
    'frac.expand.feedback.den-only':
      'Ti has midà mo il numnader. Las parts daventan pli pitschnas, perquai dovri dapli: multiplitgescha era il dumbrader.',
    'frac.expand.feedback.additive':
      'Cun extender vegni multiplitgà, betg addì. {from} giada quant dat {to}?',
    'frac.expand.lesson.explain':
      'Extender vul dir: mintga part vegn tagliada en il medem dumber da parts pli pitschnas. I dat dapli parts, ma la quantitad resta la medema: {eq}.',

    'frac.reduce.prompt': 'Scursanescha {f} dal tuttafatg.',
    'frac.reduce.step.gcd': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.step.gcd.spoken': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.step.divide': 'Dividescha dumbrader e numnader tras {g}: {eq}',
    'frac.reduce.hint.divide': 'Tschertga in dumber che divida dumbrader e numnader.',
    'frac.reduce.hint.gcd': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.feedback.one-part-only':
      'Per scursanir dividas ti dumbrader e numnader tras il medem dumber.',
    'frac.reduce.feedback.cancel-digits':
      'Scursanir vul dir divider, betg stritgar cifras. Tras tge dumber pos ti divider {n} e {d}?',
    'frac.reduce.lesson.explain':
      'Scursanir è il cuntrari: las parts vegnan unidas en parts pli grondas. I dat damain parts, ma pli grondas: {eq}.',
  },
}
