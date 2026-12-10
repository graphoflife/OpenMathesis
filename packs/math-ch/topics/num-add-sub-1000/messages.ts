/**
 * Messages of the topic num.add-sub-1000 (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'num.add1000.semi.prompt.missing': 'Ergänze: {eq}',
    'num.add1000.semi.prompt.missing.spoken': '{a} plus wie viel gibt {sum}?',
    'num.add1000.semi.step.split':
      'Zerlege beide Zahlen in Hunderter, Zehner und Einer: {first} und {second}.',
    'num.add1000.semi.step.place': '{place, select, h {Hunderter} t {Zehner} other {Einer}}: {eq}',
    'num.add1000.semi.step.place-like':
      '{place, select, h {Hunderter} t {Zehner} other {Einer}}: {eq} (wie {fact})',
    'num.add1000.semi.step.partials': 'Zähle die Zwischenresultate zusammen: {eq}',
    'num.add1000.semi.step.result': 'Ergebnis: {result}. Überschlag: {estimate}',
    'num.add1000.semi.step.almost': '{near} ist fast {round}: {eq}',
    'num.add1000.semi.step.round': 'Rechne zuerst mit {round}: {eq}',
    'num.add1000.semi.step.take-back': 'Du hast {d} zu viel addiert. Nimm {d} wieder weg: {eq}',
    'num.add1000.semi.step.count-up': 'Gesucht ist, wie viel von {a} bis {sum} fehlt. Zähle hoch.',
    'num.add1000.semi.step.jump': 'Von {from} bis {to}: {eq}',
    'num.add1000.semi.step.together': 'Zusammen: {eq}',
    'num.add1000.semi.hint.split': 'Zerlege beide Zahlen in Hunderter, Zehner und Einer.',
    'num.add1000.semi.hint.places':
      'Addiere die Hunderter, die Zehner und die Einer einzeln. Schreibe jedes Zwischenresultat auf.',
    'num.add1000.semi.hint.partials': '{expr}: Addiere zuerst die Hunderter.',
    'num.add1000.semi.hint.almost': '{near} ist fast {round}.',
    'num.add1000.semi.hint.round': 'Rechne zuerst {expr}. Wie viel hast du zu viel addiert?',
    'num.add1000.semi.hint.count-up':
      'Wie viel fehlt von {a} bis {sum}? Geh zuerst bis zum nächsten Hunderter.',
    'num.add1000.semi.hint.count-up-next':
      'Von {a} bis {next} sind es {x}. Wie viel fehlt dann noch bis {sum}?',
    'num.add1000.semi.feedback.carry-dropped':
      'Beim Addieren einer Stelle entstehen hier neue Zehner oder Hunderter. Schreibe das ganze Zwischenresultat auf, zum Beispiel {eq}. Überschlag: etwa {estimate}.',
    'num.add1000.semi.feedback.tens-as-ones':
      '{t, plural, one {In {b} steht # Zehner} other {In {b} stehen # Zehner}}. Das sind {tens}, nicht {t}.',
    'num.add1000.semi.feedback.ones-missing': 'Hast du alle Teile von {b} addiert? {eq}',
    'num.add1000.semi.feedback.compensate':
      'Du hast {round} statt {near} addiert, also {d} zu viel. Ziehe {d} wieder ab, statt nochmals {d} zu addieren.',
    'num.add1000.semi.lesson.explain':
      'Bei {task} legst du zuerst die Hunderter zusammen: 3 und 2 Hunderterplatten sind 5, also 500. Zehner: 6 und 7 Stangen sind 13 Stangen, also 130. Einer: 8 und 5 Würfel sind 13. Jetzt 500 und 130 und 13: {eq}. Schreibe jedes Zwischenresultat auf, dann verlierst du nichts.',
  },
  'fr-CH': {
    'num.add1000.semi.prompt.missing': `Complète${NBSP}: {eq}`,
    'num.add1000.semi.prompt.missing.spoken': `{a} plus combien font {sum}${NNBSP}?`,
    'num.add1000.semi.step.split': `Décompose les deux nombres en centaines, dizaines et unités${NBSP}: {first} et {second}.`,
    'num.add1000.semi.step.place': `{place, select, h {Centaines} t {Dizaines} other {Unités}}${NBSP}: {eq}`,
    'num.add1000.semi.step.place-like': `{place, select, h {Centaines} t {Dizaines} other {Unités}}${NBSP}: {eq} (comme {fact})`,
    'num.add1000.semi.step.partials': `Additionne les résultats intermédiaires${NBSP}: {eq}`,
    'num.add1000.semi.step.result': `Résultat${NBSP}: {result}. Estimation${NBSP}: {estimate}`,
    'num.add1000.semi.step.almost': `{near}, c’est presque {round}${NBSP}: {eq}`,
    'num.add1000.semi.step.round': `Calcule d’abord avec {round}${NBSP}: {eq}`,
    'num.add1000.semi.step.take-back': `Tu as ajouté {d} de trop. Enlève {d}${NBSP}: {eq}`,
    'num.add1000.semi.step.count-up':
      'On cherche combien il manque de {a} à {sum}. Compte en avançant.',
    'num.add1000.semi.step.jump': `De {from} à {to}${NBSP}: {eq}`,
    'num.add1000.semi.step.together': `Au total${NBSP}: {eq}`,
    'num.add1000.semi.hint.split': 'Décompose les deux nombres en centaines, dizaines et unités.',
    'num.add1000.semi.hint.places':
      'Additionne séparément les centaines, les dizaines et les unités. Écris chaque résultat intermédiaire.',
    'num.add1000.semi.hint.partials': `{expr}${NBSP}: additionne d’abord les centaines.`,
    'num.add1000.semi.hint.almost': '{near}, c’est presque {round}.',
    'num.add1000.semi.hint.round': `Calcule d’abord {expr}. Combien as-tu ajouté de trop${NNBSP}?`,
    'num.add1000.semi.hint.count-up': `Combien manque-t-il de {a} à {sum}${NNBSP}? Va d’abord jusqu’à la prochaine centaine.`,
    'num.add1000.semi.hint.count-up-next': `De {a} à {next}, il y a {x}. Combien manque-t-il encore jusqu’à {sum}${NNBSP}?`,
    'num.add1000.semi.feedback.carry-dropped': `En additionnant une position, il se forme ici de nouvelles dizaines ou centaines. Écris le résultat intermédiaire en entier, par exemple {eq}. Estimation${NBSP}: environ {estimate}.`,
    'num.add1000.semi.feedback.tens-as-ones':
      'Dans {b}, il y a {t, plural, one {# dizaine} other {# dizaines}}. Cela fait {tens}, pas {t}.',
    'num.add1000.semi.feedback.ones-missing': `As-tu additionné toutes les parties de {b}${NNBSP}? {eq}`,
    'num.add1000.semi.feedback.compensate':
      'Tu as ajouté {round} au lieu de {near}, donc {d} de trop. Enlève {d}, au lieu d’ajouter encore {d}.',
    'num.add1000.semi.lesson.explain': `Pour {task}, rassemble d’abord les centaines${NBSP}: 3 et 2 plaques font 5 plaques, donc 500. Dizaines${NBSP}: 6 et 7 barres font 13 barres, donc 130. Unités${NBSP}: 8 et 5 cubes font 13. Maintenant 500, 130 et 13${NBSP}: {eq}. Écris chaque résultat intermédiaire, ainsi tu ne perds rien.`,
  },
  'it-CH': {
    'num.add1000.semi.prompt.missing': 'Completa: {eq}',
    'num.add1000.semi.prompt.missing.spoken': '{a} più quanto fa {sum}?',
    'num.add1000.semi.step.split':
      'Scomponi i due numeri in centinaia, decine e unità: {first} e {second}.',
    'num.add1000.semi.step.place': '{place, select, h {Centinaia} t {Decine} other {Unità}}: {eq}',
    'num.add1000.semi.step.place-like':
      '{place, select, h {Centinaia} t {Decine} other {Unità}}: {eq} (come {fact})',
    'num.add1000.semi.step.partials': 'Addiziona i risultati intermedi: {eq}',
    'num.add1000.semi.step.result': 'Risultato: {result}. Stima: {estimate}',
    'num.add1000.semi.step.almost': '{near} è quasi {round}: {eq}',
    'num.add1000.semi.step.round': 'Prima calcola con {round}: {eq}',
    'num.add1000.semi.step.take-back': 'Hai aggiunto {d} di troppo. Togli {d}: {eq}',
    'num.add1000.semi.step.count-up': 'Si cerca quanto manca da {a} a {sum}. Conta in avanti.',
    'num.add1000.semi.step.jump': 'Da {from} a {to}: {eq}',
    'num.add1000.semi.step.together': 'In tutto: {eq}',
    'num.add1000.semi.hint.split': 'Scomponi i due numeri in centinaia, decine e unità.',
    'num.add1000.semi.hint.places':
      'Addiziona separatamente le centinaia, le decine e le unità. Scrivi ogni risultato intermedio.',
    'num.add1000.semi.hint.partials': '{expr}: addiziona prima le centinaia.',
    'num.add1000.semi.hint.almost': '{near} è quasi {round}.',
    'num.add1000.semi.hint.round': 'Prima calcola {expr}. Quanto hai aggiunto di troppo?',
    'num.add1000.semi.hint.count-up':
      'Quanto manca da {a} a {sum}? Prima arriva al prossimo centinaio.',
    'num.add1000.semi.hint.count-up-next':
      '{x, plural, one {Da {a} a {next} manca #.} other {Da {a} a {next} mancano #.}} Quanto manca ancora fino a {sum}?',
    'num.add1000.semi.feedback.carry-dropped':
      'Addizionando una posizione, qui si formano nuove decine o centinaia. Scrivi il risultato intermedio per intero, per esempio {eq}. Stima: circa {estimate}.',
    'num.add1000.semi.feedback.tens-as-ones':
      '{t, plural, one {In {b} c’è # decina} other {In {b} ci sono # decine}}. Sono {tens}, non {t}.',
    'num.add1000.semi.feedback.ones-missing': 'Hai addizionato tutte le parti di {b}? {eq}',
    'num.add1000.semi.feedback.compensate':
      'Hai aggiunto {round} invece di {near}, quindi {d} di troppo. Togli {d}, invece di aggiungere ancora {d}.',
    'num.add1000.semi.lesson.explain':
      'Per {task} metti insieme prima le centinaia: 3 e 2 piastre fanno 5 piastre, cioè 500. Decine: 6 e 7 barrette fanno 13 barrette, cioè 130. Unità: 8 e 5 cubetti fanno 13. Ora 500, 130 e 13: {eq}. Scrivi ogni risultato intermedio, così non perdi niente.',
  },
  en: {
    'num.add1000.semi.prompt.missing': 'Find the missing number: {eq}',
    'num.add1000.semi.prompt.missing.spoken': '{a} plus what makes {sum}?',
    'num.add1000.semi.step.split':
      'Split both numbers into hundreds, tens and ones: {first} and {second}.',
    'num.add1000.semi.step.place': '{place, select, h {Hundreds} t {Tens} other {Ones}}: {eq}',
    'num.add1000.semi.step.place-like':
      '{place, select, h {Hundreds} t {Tens} other {Ones}}: {eq} (like {fact})',
    'num.add1000.semi.step.partials': 'Add the partial results: {eq}',
    'num.add1000.semi.step.result': 'Result: {result}. Estimate: {estimate}',
    'num.add1000.semi.step.almost': '{near} is almost {round}: {eq}',
    'num.add1000.semi.step.round': 'Work it out with {round} first: {eq}',
    'num.add1000.semi.step.take-back': 'You added {d} too many. Take {d} away again: {eq}',
    'num.add1000.semi.step.count-up':
      'You are looking for how much is missing from {a} to {sum}. Count up.',
    'num.add1000.semi.step.jump': 'From {from} to {to}: {eq}',
    'num.add1000.semi.step.together': 'Together: {eq}',
    'num.add1000.semi.hint.split': 'Split both numbers into hundreds, tens and ones.',
    'num.add1000.semi.hint.places':
      'Add the hundreds, the tens and the ones separately. Write down each partial result.',
    'num.add1000.semi.hint.partials': '{expr}: add the hundreds first.',
    'num.add1000.semi.hint.almost': '{near} is almost {round}.',
    'num.add1000.semi.hint.round': 'Work out {expr} first. How many too many did you add?',
    'num.add1000.semi.hint.count-up':
      'How much is missing from {a} to {sum}? Go to the next hundred first.',
    'num.add1000.semi.hint.count-up-next':
      'From {a} to {next} is {x}. How much is still missing to {sum}?',
    'num.add1000.semi.feedback.carry-dropped':
      'Adding one place can make new tens or hundreds, and here it does. Write down the whole partial result, for example {eq}. Estimate: about {estimate}.',
    'num.add1000.semi.feedback.tens-as-ones':
      '{b} has {t, plural, one {# ten} other {# tens}}. That is {tens}, not {t}.',
    'num.add1000.semi.feedback.ones-missing': 'Did you add all the parts of {b}? {eq}',
    'num.add1000.semi.feedback.compensate':
      'You added {round} instead of {near}, so {d} too many. Take {d} away instead of adding {d} more.',
    'num.add1000.semi.lesson.explain':
      'For {task}, put the hundreds together first: 3 and 2 flats are 5 flats, that is 500. Tens: 6 and 7 rods are 13 rods, that is 130. Ones: 8 and 5 cubes are 13. Now 500 and 130 and 13: {eq}. Write down each partial result so that you lose nothing.',
  },
  rm: {
    'num.add1000.semi.prompt.missing': 'Cumpletta: {eq}',
    'num.add1000.semi.prompt.missing.spoken': '{a} plus quant dat {sum}?',
    'num.add1000.semi.step.split':
      'Decumpona omadus dumbers en tschientainas, dieschinas ed unitads: {first} e {second}.',
    'num.add1000.semi.step.place':
      '{place, select, h {Tschientainas} t {Dieschinas} other {Unitads}}: {eq}',
    'num.add1000.semi.step.place-like':
      '{place, select, h {Tschientainas} t {Dieschinas} other {Unitads}}: {eq} (sco {fact})',
    'num.add1000.semi.step.partials': 'Fa plus cun ils resultats intermediars: {eq}',
    'num.add1000.semi.step.result': 'Resultat: {result}. Stima: {estimate}',
    'num.add1000.semi.step.almost': '{near} è quasi {round}: {eq}',
    'num.add1000.semi.step.round': 'Quinta l’emprim cun {round}: {eq}',
    'num.add1000.semi.step.take-back':
      'Uschia has ti fatg plus {d} memia bler. Prenda davent {d}: {eq}',
    'num.add1000.semi.step.count-up':
      'Ti tschertgas quant che manca da {a} fin {sum}. Dumbra vinavant.',
    'num.add1000.semi.step.jump': 'Da {from} fin {to}: {eq}',
    'num.add1000.semi.step.together': 'Ensemen: {eq}',
    'num.add1000.semi.hint.split':
      'Decumpona omadus dumbers en tschientainas, dieschinas ed unitads.',
    'num.add1000.semi.hint.places':
      'Fa plus separadamain cun las tschientainas, las dieschinas e las unitads. Scriva si mintga resultat intermediar.',
    'num.add1000.semi.hint.partials': '{expr}: fa l’emprim plus cun las tschientainas.',
    'num.add1000.semi.hint.almost': '{near} è quasi {round}.',
    'num.add1000.semi.hint.round': 'Quinta l’emprim {expr}. Quant has ti fatg plus memia bler?',
    'num.add1000.semi.hint.count-up':
      'Quant manca da {a} fin {sum}? Va l’emprim fin la proxima tschientaina.',
    'num.add1000.semi.hint.count-up-next':
      '{x, plural, one {Da {a} fin {next} manca #.} other {Da {a} fin {next} mancan #.}} Quant manca anc fin {sum}?',
    'num.add1000.semi.feedback.carry-dropped':
      'Cun far plus en ina posiziun dat quai qua novas dieschinas u tschientainas. Scriva si l’entir resultat intermediar, per exempel {eq}. Stima: var {estimate}.',
    'num.add1000.semi.feedback.tens-as-ones':
      '{b} ha {t, plural, one {# dieschina} other {# dieschinas}}. Quai èn {tens}, betg {t}.',
    'num.add1000.semi.feedback.ones-missing': 'Has ti fatg plus cun tut las parts da {b}? {eq}',
    'num.add1000.semi.feedback.compensate':
      'Ti has fatg plus {round} empè da {near}, pia {d} memia bler. Prenda davent {d} empè da far plus anc {d}.',
    'num.add1000.semi.lesson.explain':
      'Per {task} metta l’emprim ensemen las tschientainas: 3 e 2 plattas fan 5 plattas, quai è 500. Dieschinas: 6 e 7 bastuns fan 13 bastuns, quai è 130. Unitads: 8 e 5 cubs fan 13. Ussa 500 e 130 e 13: {eq}. Scriva si mintga resultat intermediar, uschia na perdas ti nagut.',
  },
}
