/**
 * Messages of the topic frac.add-sub (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'frac.add.like.step.add': 'Die Nenner sind gleich. Addiere die Zähler: {eq}',
    'frac.add.like.step.reduce': 'Kürze: {eq}',
    'frac.add.like.hint.same':
      'Die Nenner sind gleich, also sind die Stücke gleich gross. Zähle die Stücke zusammen.',
    'frac.add.like.hint.count': 'Addiere {a} und {b}. Der Nenner bleibt {n}.',
    'frac.add.like.feedback.den-added':
      'Der Nenner sagt, wie gross die Stücke sind. Die Stücke bleiben gleich gross, also bleibt der Nenner {n}.',
    'frac.add.like.lesson.explain':
      'Gleichnamige Brüche haben gleich grosse Stücke. Du zählst die Stücke einfach zusammen: {eq}. Der Nenner bleibt gleich.',

    'frac.add.unlike.step.common':
      'Die Nenner {b} und {d} sind verschieden. Ein gemeinsamer Nenner ist ihr kgV: {D}.',
    'frac.add.unlike.step.common.spoken':
      'Die Nenner {b} und {d} sind verschieden. Ein gemeinsamer Nenner ist ihr kleinstes gemeinsames Vielfaches: {D}.',
    'frac.add.unlike.step.expand': 'Erweitere {f} mit {k}: {eq}',
    'frac.add.unlike.step.add': 'Jetzt sind die Nenner gleich. Addiere die Zähler: {eq}',
    'frac.add.unlike.step.reduce': 'Kürze: {eq}',
    'frac.add.unlike.hint.different': 'Die Nenner sind verschieden. Mache sie zuerst gleich.',
    'frac.add.unlike.hint.common': 'Ein gemeinsamer Nenner ist {D}.',
    'frac.add.unlike.hint.expanded': '{first} und {second}',
    'frac.add.unlike.feedback.num-and-den':
      'Zähler und Nenner darfst du nicht einfach addieren. {wrong} ist sogar kleiner als {larger}, das kann nicht stimmen. Mache zuerst die Nenner gleich.',
    'frac.add.unlike.feedback.den-only': 'Beim Erweitern multiplizierst du auch den Zähler: {eq}',
    'frac.add.unlike.feedback.wrong-factor':
      'Jeder Bruch hat seinen eigenen Faktor: {first}, aber {second}.',
    'frac.add.unlike.lesson.explain':
      '{f1} und {f2} kannst du nicht direkt zusammenzählen: Die Stücke sind verschieden gross. Schneide beide in Zwölftel. Dann sind alle Stücke gleich gross: {eq}.',
  },
  'fr-CH': {
    'frac.add.like.step.add': `Les dénominateurs sont égaux. Additionne les numérateurs${NBSP}: {eq}`,
    'frac.add.like.step.reduce': `Simplifie${NBSP}: {eq}`,
    'frac.add.like.hint.same':
      'Les dénominateurs sont égaux, donc les parts ont la même taille. Compte les parts ensemble.',
    'frac.add.like.hint.count': 'Additionne {a} et {b}. Le dénominateur reste {n}.',
    'frac.add.like.feedback.den-added':
      'Le dénominateur indique la taille des parts. Les parts gardent la même taille, donc le dénominateur reste {n}.',
    'frac.add.like.lesson.explain': `Des fractions de même dénominateur ont des parts de même taille. Tu comptes simplement les parts${NBSP}: {eq}. Le dénominateur ne change pas.`,

    'frac.add.unlike.step.common': `Les dénominateurs {b} et {d} sont différents. Un dénominateur commun est leur PPMC${NBSP}: {D}.`,
    'frac.add.unlike.step.common.spoken': `Les dénominateurs {b} et {d} sont différents. Un dénominateur commun est leur plus petit multiple commun${NBSP}: {D}.`,
    'frac.add.unlike.step.expand': `Amplifie {f} par {k}${NBSP}: {eq}`,
    'frac.add.unlike.step.add': `Maintenant, les dénominateurs sont égaux. Additionne les numérateurs${NBSP}: {eq}`,
    'frac.add.unlike.step.reduce': `Simplifie${NBSP}: {eq}`,
    'frac.add.unlike.hint.different': 'Les dénominateurs sont différents. Rends-les d’abord égaux.',
    'frac.add.unlike.hint.common': 'Un dénominateur commun est {D}.',
    'frac.add.unlike.hint.expanded': '{first} et {second}',
    'frac.add.unlike.feedback.num-and-den': `On n’additionne pas les numérateurs et les dénominateurs. {wrong} est même plus petit que {larger}${NBSP}: c’est impossible. Rends d’abord les dénominateurs égaux.`,
    'frac.add.unlike.feedback.den-only': `En amplifiant, tu multiplies aussi le numérateur${NBSP}: {eq}`,
    'frac.add.unlike.feedback.wrong-factor': `Chaque fraction a son propre facteur${NBSP}: {first}, mais {second}.`,
    'frac.add.unlike.lesson.explain': `Tu ne peux pas additionner directement {f1} et {f2}${NBSP}: les parts n’ont pas la même taille. Coupe les deux en douzièmes. Toutes les parts ont alors la même taille${NBSP}: {eq}.`,
  },
  'it-CH': {
    'frac.add.like.step.add': 'I denominatori sono uguali. Addiziona i numeratori: {eq}',
    'frac.add.like.step.reduce': 'Semplifica: {eq}',
    'frac.add.like.hint.same':
      'I denominatori sono uguali, quindi le parti sono grandi uguali. Conta le parti insieme.',
    'frac.add.like.hint.count': 'Addiziona {a} e {b}. Il denominatore resta {n}.',
    'frac.add.like.feedback.den-added':
      'Il denominatore dice quanto sono grandi le parti. Le parti restano uguali, quindi il denominatore resta {n}.',
    'frac.add.like.lesson.explain':
      'Le frazioni con lo stesso denominatore hanno parti uguali. Conti semplicemente le parti: {eq}. Il denominatore non cambia.',

    'frac.add.unlike.step.common':
      'I denominatori {b} e {d} sono diversi. Un denominatore comune è il loro mcm: {D}.',
    'frac.add.unlike.step.common.spoken':
      'I denominatori {b} e {d} sono diversi. Un denominatore comune è il loro minimo comune multiplo: {D}.',
    'frac.add.unlike.step.expand': 'Amplifica {f} per {k}: {eq}',
    'frac.add.unlike.step.add': 'Ora i denominatori sono uguali. Addiziona i numeratori: {eq}',
    'frac.add.unlike.step.reduce': 'Semplifica: {eq}',
    'frac.add.unlike.hint.different': 'I denominatori sono diversi. Prima rendili uguali.',
    'frac.add.unlike.hint.common': 'Un denominatore comune è {D}.',
    'frac.add.unlike.hint.expanded': '{first} e {second}',
    'frac.add.unlike.feedback.num-and-den':
      'Non si addizionano semplicemente numeratori e denominatori. {wrong} è addirittura minore di {larger}: non può essere. Prima rendi uguali i denominatori.',
    'frac.add.unlike.feedback.den-only': 'Quando amplifichi, moltiplica anche il numeratore: {eq}',
    'frac.add.unlike.feedback.wrong-factor':
      'Ogni frazione ha il suo fattore: {first}, ma {second}.',
    'frac.add.unlike.lesson.explain':
      'Non puoi addizionare direttamente {f1} e {f2}: le parti non sono grandi uguali. Taglia entrambe in dodicesimi. Così tutte le parti sono uguali: {eq}.',
  },
  en: {
    'frac.add.like.step.add': 'The denominators are the same. Add the numerators: {eq}',
    'frac.add.like.step.reduce': 'Reduce: {eq}',
    'frac.add.like.hint.same':
      'The denominators are the same, so the pieces are the same size. Count the pieces together.',
    'frac.add.like.hint.count': 'Add {a} and {b}. The denominator stays {n}.',
    'frac.add.like.feedback.den-added':
      'The denominator tells the size of the pieces. The pieces stay the same size, so the denominator stays {n}.',
    'frac.add.like.lesson.explain':
      'Like fractions have pieces of the same size. You simply count the pieces: {eq}. The denominator stays the same.',

    'frac.add.unlike.step.common':
      'The denominators {b} and {d} are different. A common denominator is their least common multiple: {D}.',
    'frac.add.unlike.step.common.spoken':
      'The denominators {b} and {d} are different. A common denominator is their least common multiple: {D}.',
    'frac.add.unlike.step.expand': 'Expand {f} by {k}: {eq}',
    'frac.add.unlike.step.add': 'Now the denominators are the same. Add the numerators: {eq}',
    'frac.add.unlike.step.reduce': 'Reduce: {eq}',
    'frac.add.unlike.hint.different': 'The denominators are different. Make them the same first.',
    'frac.add.unlike.hint.common': 'A common denominator is {D}.',
    'frac.add.unlike.hint.expanded': '{first} and {second}',
    'frac.add.unlike.feedback.num-and-den':
      'You cannot just add the numerators and the denominators. {wrong} is even smaller than {larger}, so it cannot be right. Make the denominators the same first.',
    'frac.add.unlike.feedback.den-only': 'When you expand, multiply the numerator too: {eq}',
    'frac.add.unlike.feedback.wrong-factor':
      'Each fraction has its own factor: {first}, but {second}.',
    'frac.add.unlike.lesson.explain':
      'You cannot add {f1} and {f2} directly: the pieces are different sizes. Cut both into twelfths. Then all pieces are the same size: {eq}.',
  },
  rm: {
    'frac.add.like.step.add': 'Ils numnaders èn ils medems. Addescha ils dumbraders: {eq}',
    'frac.add.like.step.reduce': 'Scursanescha: {eq}',
    'frac.add.like.hint.same':
      'Ils numnaders èn ils medems, uschia èn las parts tuttina grondas. Dumbra las parts ensemen.',
    'frac.add.like.hint.count': 'Addescha {a} e {b}. Il numnader resta {n}.',
    'frac.add.like.feedback.den-added':
      'Il numnader di quant grondas che las parts èn. Las parts restan tuttina grondas, perquai resta il numnader {n}.',
    'frac.add.like.lesson.explain':
      'Fracziuns cun il medem numnader han parts tuttina grondas. Ti dumbras simplamain las parts: {eq}. Il numnader resta il medem.',

    'frac.add.unlike.step.common':
      'Ils numnaders {b} e {d} èn differents. In numnader cuminaivel è lur pli pitschen multipel cuminaivel: {D}.',
    'frac.add.unlike.step.common.spoken':
      'Ils numnaders {b} e {d} èn differents. In numnader cuminaivel è lur pli pitschen multipel cuminaivel: {D}.',
    'frac.add.unlike.step.expand': 'Extenda {f} cun {k}: {eq}',
    'frac.add.unlike.step.add': 'Ussa èn ils numnaders ils medems. Addescha ils dumbraders: {eq}',
    'frac.add.unlike.step.reduce': 'Scursanescha: {eq}',
    'frac.add.unlike.hint.different': 'Ils numnaders èn differents. Fa els l’emprim ils medems.',
    'frac.add.unlike.hint.common': 'In numnader cuminaivel è {D}.',
    'frac.add.unlike.hint.expanded': '{first} e {second}',
    'frac.add.unlike.feedback.num-and-den':
      'Ti na dastas betg simplamain addir dumbraders e numnaders. {wrong} è schizunt pli pitschen che {larger}, quai na po betg esser. Fa l’emprim ils numnaders ils medems.',
    'frac.add.unlike.feedback.den-only': 'Cun extender multiplitgeschas ti era il dumbrader: {eq}',
    'frac.add.unlike.feedback.wrong-factor':
      'Mintga fracziun ha ses agen factur: {first}, ma {second}.',
    'frac.add.unlike.lesson.explain':
      'Ti na pos betg addir directamain {f1} e {f2}: las parts n’èn betg tuttina grondas. Taglia omaduas en dudeschavels. Lura èn tut las parts tuttina grondas: {eq}.',
  },
}
