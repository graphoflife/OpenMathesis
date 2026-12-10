/** Messages of num.sub1000.semi (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const subMessages: Messages = {
  'de-CH': {
    'num.sub1000.semi.prompt.missing': 'Ergänze: {eq}',
    'num.sub1000.semi.prompt.missing.spoken': '{m} minus wie viel gibt {r}?',
    'num.sub1000.semi.step.split': 'Zerlege {s}: {eq}',
    'num.sub1000.semi.step.part':
      '{place, select, h {Nimm zuerst die Hunderter weg} t {Dann die Zehner} other {Dann die Einer}}: {eq}',
    'num.sub1000.semi.step.result': 'Ergebnis: {result}. Probe: {check}',
    'num.sub1000.semi.step.almost': '{s} ist fast {round}: {eq}',
    'num.sub1000.semi.step.round': 'Nimm zuerst {round} weg: {eq}',
    'num.sub1000.semi.step.give-back': 'Du hast {d} zu viel weggenommen. Gib {d} wieder dazu: {eq}',
    'num.sub1000.semi.step.count-up': 'Zähle von {from} bis {to} hoch.',
    'num.sub1000.semi.step.jump': 'Von {from} bis {to}: {eq}',
    'num.sub1000.semi.step.together': 'Zusammen: {eq}',
    'num.sub1000.semi.step.missing': 'Gesucht ist {s}: {eq}',
    'num.sub1000.semi.hint.missing': 'Wie viel fehlt von {r} bis {m}? Zähle hoch.',
    'num.sub1000.semi.hint.next-hundred': 'Gehe zuerst von {from} bis {next}.',
    'num.sub1000.semi.hint.close':
      '{m} und {s} liegen nah beieinander. Zähle von {s} bis {m} hoch.',
    'num.sub1000.semi.hint.almost': '{s} ist fast {round}.',
    'num.sub1000.semi.hint.round': 'Rechne zuerst {expr}. Wie viel hast du zu viel weggenommen?',
    'num.sub1000.semi.hint.split': 'Zerlege {s} in Hunderter, Zehner und Einer.',
    'num.sub1000.semi.hint.hundreds': 'Nimm zuerst die Hunderter weg: {expr}',
    'num.sub1000.semi.feedback.smaller-from-larger':
      '{place, select, t {Bei den Zehnern} other {Bei den Einern}} hast du {wrong} statt {right} gerechnet. Nimm lieber Schritt für Schritt weg. Prüfe: {task} ist weniger als {eq}.',
    'num.sub1000.semi.feedback.compensate':
      'Du hast {round} statt {s} weggenommen, also {d} zu viel. Gib {d} wieder dazu, statt nochmals {d} wegzunehmen.',
  },
  'fr-CH': {
    'num.sub1000.semi.prompt.missing': `Complète${NBSP}: {eq}`,
    'num.sub1000.semi.prompt.missing.spoken': `{m} moins combien font {r}${NNBSP}?`,
    'num.sub1000.semi.step.split': `Décompose {s}${NBSP}: {eq}`,
    'num.sub1000.semi.step.part': `{place, select, h {Enlève d’abord les centaines} t {Puis les dizaines} other {Puis les unités}}${NBSP}: {eq}`,
    'num.sub1000.semi.step.result': `Résultat${NBSP}: {result}. Preuve${NBSP}: {check}`,
    'num.sub1000.semi.step.almost': `{s}, c’est presque {round}${NBSP}: {eq}`,
    'num.sub1000.semi.step.round': `Enlève d’abord {round}${NBSP}: {eq}`,
    'num.sub1000.semi.step.give-back': `Tu as enlevé {d} de trop. Rajoute {d}${NBSP}: {eq}`,
    'num.sub1000.semi.step.count-up': 'Compte en avançant de {from} à {to}.',
    'num.sub1000.semi.step.jump': `De {from} à {to}${NBSP}: {eq}`,
    'num.sub1000.semi.step.together': `Au total${NBSP}: {eq}`,
    'num.sub1000.semi.step.missing': `Le nombre cherché est {s}${NBSP}: {eq}`,
    'num.sub1000.semi.hint.missing': `Combien manque-t-il de {r} à {m}${NNBSP}? Compte en avançant.`,
    'num.sub1000.semi.hint.next-hundred': 'Va d’abord de {from} à {next}.',
    'num.sub1000.semi.hint.close': '{m} et {s} sont proches. Compte en avançant de {s} à {m}.',
    'num.sub1000.semi.hint.almost': '{s}, c’est presque {round}.',
    'num.sub1000.semi.hint.round': `Calcule d’abord {expr}. Combien as-tu enlevé de trop${NNBSP}?`,
    'num.sub1000.semi.hint.split': 'Décompose {s} en centaines, dizaines et unités.',
    'num.sub1000.semi.hint.hundreds': `Enlève d’abord les centaines${NBSP}: {expr}`,
    'num.sub1000.semi.feedback.smaller-from-larger': `{place, select, t {Aux dizaines} other {Aux unités}}, tu as calculé {wrong} au lieu de {right}. Enlève plutôt pas à pas. Vérifie${NBSP}: {task} est moins que {eq}.`,
    'num.sub1000.semi.feedback.compensate':
      'Tu as enlevé {round} au lieu de {s}, donc {d} de trop. Rajoute {d}, au lieu d’enlever encore {d}.',
  },
  'it-CH': {
    'num.sub1000.semi.prompt.missing': 'Completa: {eq}',
    'num.sub1000.semi.prompt.missing.spoken': '{m} meno quanto fa {r}?',
    'num.sub1000.semi.step.split': 'Scomponi {s}: {eq}',
    'num.sub1000.semi.step.part':
      '{place, select, h {Togli prima le centinaia} t {Poi le decine} other {Poi le unità}}: {eq}',
    'num.sub1000.semi.step.result': 'Risultato: {result}. Prova: {check}',
    'num.sub1000.semi.step.almost': '{s} è quasi {round}: {eq}',
    'num.sub1000.semi.step.round': 'Togli prima {round}: {eq}',
    'num.sub1000.semi.step.give-back': 'Hai tolto {d} di troppo. Rimetti {d}: {eq}',
    'num.sub1000.semi.step.count-up': 'Conta in avanti da {from} a {to}.',
    'num.sub1000.semi.step.jump': 'Da {from} a {to}: {eq}',
    'num.sub1000.semi.step.together': 'In tutto: {eq}',
    'num.sub1000.semi.step.missing': 'Il numero cercato è {s}: {eq}',
    'num.sub1000.semi.hint.missing': 'Quanto manca da {r} a {m}? Conta in avanti.',
    'num.sub1000.semi.hint.next-hundred': 'Vai prima da {from} a {next}.',
    'num.sub1000.semi.hint.close': '{m} e {s} sono vicini. Conta in avanti da {s} a {m}.',
    'num.sub1000.semi.hint.almost': '{s} è quasi {round}.',
    'num.sub1000.semi.hint.round': 'Prima calcola {expr}. Quanto hai tolto di troppo?',
    'num.sub1000.semi.hint.split': 'Scomponi {s} in centinaia, decine e unità.',
    'num.sub1000.semi.hint.hundreds': 'Togli prima le centinaia: {expr}',
    'num.sub1000.semi.feedback.smaller-from-larger':
      '{place, select, t {Nelle decine} other {Nelle unità}} hai calcolato {wrong} invece di {right}. Togli piuttosto passo per passo. Controlla: {task} è meno di {eq}.',
    'num.sub1000.semi.feedback.compensate':
      'Hai tolto {round} invece di {s}, quindi {d} di troppo. Rimetti {d}, invece di togliere ancora {d}.',
  },
  en: {
    'num.sub1000.semi.prompt.missing': 'Find the missing number: {eq}',
    'num.sub1000.semi.prompt.missing.spoken': '{m} minus what makes {r}?',
    'num.sub1000.semi.step.split': 'Split {s}: {eq}',
    'num.sub1000.semi.step.part':
      '{place, select, h {Take away the hundreds first} t {Then the tens} other {Then the ones}}: {eq}',
    'num.sub1000.semi.step.result': 'Result: {result}. Check: {check}',
    'num.sub1000.semi.step.almost': '{s} is almost {round}: {eq}',
    'num.sub1000.semi.step.round': 'Take away {round} first: {eq}',
    'num.sub1000.semi.step.give-back': 'You took away {d} too many. Give {d} back: {eq}',
    'num.sub1000.semi.step.count-up': 'Count up from {from} to {to}.',
    'num.sub1000.semi.step.jump': 'From {from} to {to}: {eq}',
    'num.sub1000.semi.step.together': 'Together: {eq}',
    'num.sub1000.semi.step.missing': 'The missing number is {s}: {eq}',
    'num.sub1000.semi.hint.missing': 'How much is missing from {r} to {m}? Count up.',
    'num.sub1000.semi.hint.next-hundred': 'Go from {from} to {next} first.',
    'num.sub1000.semi.hint.close': '{m} and {s} are close together. Count up from {s} to {m}.',
    'num.sub1000.semi.hint.almost': '{s} is almost {round}.',
    'num.sub1000.semi.hint.round': 'Work out {expr} first. How many too many did you take away?',
    'num.sub1000.semi.hint.split': 'Split {s} into hundreds, tens and ones.',
    'num.sub1000.semi.hint.hundreds': 'Take away the hundreds first: {expr}',
    'num.sub1000.semi.feedback.smaller-from-larger':
      'In the {place, select, t {tens} other {ones}} you worked out {wrong} instead of {right}. Take away step by step instead. Check: {task} is less than {eq}.',
    'num.sub1000.semi.feedback.compensate':
      'You took away {round} instead of {s}, so {d} too many. Give {d} back instead of taking away {d} more.',
  },
  rm: {
    'num.sub1000.semi.prompt.missing': 'Cumpletta: {eq}',
    'num.sub1000.semi.prompt.missing.spoken': '{m} minus quant dat {r}?',
    'num.sub1000.semi.step.split': 'Decumpona {s}: {eq}',
    'num.sub1000.semi.step.part':
      '{place, select, h {Prenda l’emprim davent las tschientainas} t {Lura las dieschinas} other {Lura las unitads}}: {eq}',
    'num.sub1000.semi.step.result': 'Resultat: {result}. Cumprova: {check}',
    'num.sub1000.semi.step.almost': '{s} è quasi {round}: {eq}',
    'num.sub1000.semi.step.round': 'Prenda l’emprim davent {round}: {eq}',
    'num.sub1000.semi.step.give-back':
      'Ti has prendì davent {d} memia bler. Dà puspè {d} vitiers: {eq}',
    'num.sub1000.semi.step.count-up': 'Dumbra vinavant da {from} fin {to}.',
    'num.sub1000.semi.step.jump': 'Da {from} fin {to}: {eq}',
    'num.sub1000.semi.step.together': 'Ensemen: {eq}',
    'num.sub1000.semi.step.missing': 'Il dumber tschertgà è {s}: {eq}',
    'num.sub1000.semi.hint.missing': 'Quant manca da {r} fin {m}? Dumbra vinavant.',
    'num.sub1000.semi.hint.next-hundred': 'Va l’emprim da {from} fin {next}.',
    'num.sub1000.semi.hint.close':
      '{m} e {s} èn datiers in da l’auter. Dumbra vinavant da {s} fin {m}.',
    'num.sub1000.semi.hint.almost': '{s} è quasi {round}.',
    'num.sub1000.semi.hint.round': 'Quinta l’emprim {expr}. Quant has ti prendì davent memia bler?',
    'num.sub1000.semi.hint.split': 'Decumpona {s} en tschientainas, dieschinas ed unitads.',
    'num.sub1000.semi.hint.hundreds': 'Prenda l’emprim davent las tschientainas: {expr}',
    'num.sub1000.semi.feedback.smaller-from-larger':
      '{place, select, t {Tar las dieschinas} other {Tar las unitads}} has ti quintà {wrong} empè da {right}. Prenda plitost davent pass per pass. Controllescha: {task} è pli pauc che {eq}.',
    'num.sub1000.semi.feedback.compensate':
      'Ti has prendì davent {round} empè da {s}, pia {d} memia bler. Dà puspè {d} vitiers empè da prender davent anc {d}.',
  },
}
