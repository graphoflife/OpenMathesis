/** Messages of num.addsub1000.mental (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const mentalMessages: Messages = {
  'de-CH': {
    'num.addsub1000.mental.prompt.complete': 'Ergänze: {eq}',
    'num.addsub1000.mental.prompt.complete.spoken': '{a} plus wie viel gibt {sum}?',
    'num.addsub1000.mental.step.like':
      'Rechne mit den {place, select, hundreds {Hundertern} other {Zehnern}} wie mit Einern: {fact}',
    'num.addsub1000.mental.step.keep':
      '{place, select, hundreds {Die Zehner und die Einer bleiben gleich} other {Die Hunderter und die Einer bleiben gleich}}: {eq}',
    'num.addsub1000.mental.step.to-full':
      '{dir, select, up {Zuerst bis zum vollen {place, select, hundred {Hunderter} other {Zehner}}} other {Zuerst zurück bis zum vollen {place, select, hundred {Hunderter} other {Zehner}}}}: {eq}',
    'num.addsub1000.mental.step.rest':
      '{dir, select, up {Dann noch {rest} dazu} other {Dann noch {rest} weg}}: {eq}',
    'num.addsub1000.mental.step.from-full':
      '{a} ist ein voller {place, select, hundred {Hunderter} other {Zehner}}: {eq}',
    'num.addsub1000.mental.step.ones-later':
      '{u, plural, one {Lass den 1 Einer zuerst weg} other {Lass die # Einer zuerst weg}}: {eq}',
    'num.addsub1000.mental.step.ones-back':
      '{u, plural, one {Dann kommt der 1 Einer wieder dazu} other {Dann kommen die # Einer wieder dazu}}: {eq}',
    'num.addsub1000.mental.step.count-up': 'Wie viel fehlt von {a} bis {sum}? Zähle hoch.',
    'num.addsub1000.mental.step.jump': 'Von {from} bis {to}: {eq}',
    'num.addsub1000.mental.step.together': 'Zusammen: {eq}',
    'num.addsub1000.mental.step.missing': 'Es fehlen {b}: {eq}',
    'num.addsub1000.mental.step.hundreds-first': 'Nimm zuerst die Hunderter weg: {eq}',
    'num.addsub1000.mental.hint.like':
      'Rechne mit den {place, select, hundreds {Hundertern} other {Zehnern}} wie mit Einern.',
    'num.addsub1000.mental.hint.fact': 'Wie viel ist {expr}?',
    'num.addsub1000.mental.hint.full':
      '{dir, select, up {Gehe zuerst bis zum vollen {place, select, hundred {Hunderter} other {Zehner}}.} other {Gehe zuerst zurück bis zum vollen {place, select, hundred {Hunderter} other {Zehner}}.}}',
    'num.addsub1000.mental.hint.split': 'Zerlege {b} in {first} und {rest}.',
    'num.addsub1000.mental.hint.ones-later':
      '{u, plural, one {Lass den 1 Einer zuerst weg.} other {Lass die # Einer zuerst weg.}}',
    'num.addsub1000.mental.hint.count-up':
      'Wie viel fehlt von {a} bis {sum}? Gehe zuerst bis zum nächsten Hunderter.',
    'num.addsub1000.mental.hint.thousand': 'Nimm zuerst die Hunderter weg, dann die Zehner.',
    'num.addsub1000.mental.feedback.place-shifted':
      '{b} sind {k} {place, select, hundreds {Hunderter} other {Zehner}}. Rechne sie bei den {place, select, hundreds {Hundertern} other {Zehnern}}, nicht eine Stelle weiter rechts.',
    'num.addsub1000.mental.feedback.hundred-dropped':
      'Die Zehner gehen über {hundred}. Dann wird auch der Hunderter um 1 grösser.',
    'num.addsub1000.mental.feedback.hundred-not-reduced':
      'Die Zehner gehen unter {hundred}. Dann wird auch der Hunderter um 1 kleiner.',
  },
  'fr-CH': {
    'num.addsub1000.mental.prompt.complete': `Complète${NBSP}: {eq}`,
    'num.addsub1000.mental.prompt.complete.spoken': `{a} plus combien font {sum}${NNBSP}?`,
    'num.addsub1000.mental.step.like': `Calcule avec les {place, select, hundreds {centaines} other {dizaines}} comme avec des unités${NBSP}: {fact}`,
    'num.addsub1000.mental.step.keep': `{place, select, hundreds {Les dizaines et les unités ne changent pas} other {Les centaines et les unités ne changent pas}}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.to-full': `{dir, select, up {D’abord jusqu’à la {place, select, hundred {centaine} other {dizaine}} entière} other {D’abord en arrière jusqu’à la {place, select, hundred {centaine} other {dizaine}} entière}}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.rest': `{dir, select, up {Puis encore {rest} de plus} other {Puis encore {rest} de moins}}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.from-full': `{a} est une {place, select, hundred {centaine} other {dizaine}} entière${NBSP}: {eq}`,
    'num.addsub1000.mental.step.ones-later': `{u, plural, one {Laisse d’abord de côté l’unité} other {Laisse d’abord de côté les # unités}}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.ones-back': `{u, plural, one {Puis ajoute l’unité} other {Puis ajoute les # unités}}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.count-up': `Combien manque-t-il de {a} à {sum}${NNBSP}? Compte en avançant.`,
    'num.addsub1000.mental.step.jump': `De {from} à {to}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.together': `Au total${NBSP}: {eq}`,
    'num.addsub1000.mental.step.missing': `Il manque {b}${NBSP}: {eq}`,
    'num.addsub1000.mental.step.hundreds-first': `Enlève d’abord les centaines${NBSP}: {eq}`,
    'num.addsub1000.mental.hint.like':
      'Calcule avec les {place, select, hundreds {centaines} other {dizaines}} comme avec des unités.',
    'num.addsub1000.mental.hint.fact': `Combien font {expr}${NNBSP}?`,
    'num.addsub1000.mental.hint.full':
      '{dir, select, up {Va d’abord jusqu’à la {place, select, hundred {centaine} other {dizaine}} entière.} other {Recule d’abord jusqu’à la {place, select, hundred {centaine} other {dizaine}} entière.}}',
    'num.addsub1000.mental.hint.split': 'Décompose {b} en {first} et {rest}.',
    'num.addsub1000.mental.hint.ones-later':
      '{u, plural, one {Laisse d’abord de côté l’unité.} other {Laisse d’abord de côté les # unités.}}',
    'num.addsub1000.mental.hint.count-up': `Combien manque-t-il de {a} à {sum}${NNBSP}? Va d’abord jusqu’à la prochaine centaine.`,
    'num.addsub1000.mental.hint.thousand': 'Enlève d’abord les centaines, puis les dizaines.',
    'num.addsub1000.mental.feedback.place-shifted':
      '{b}, c’est {place, select, hundreds {{k, plural, one {# centaine} other {# centaines}}} other {{k, plural, one {# dizaine} other {# dizaines}}}}. Calcule-les avec les {place, select, hundreds {centaines} other {dizaines}}, pas une position plus à droite.',
    'num.addsub1000.mental.feedback.hundred-dropped':
      'Les dizaines dépassent {hundred}. Alors la centaine augmente aussi de 1.',
    'num.addsub1000.mental.feedback.hundred-not-reduced':
      'Les dizaines passent sous {hundred}. Alors la centaine diminue aussi de 1.',
  },
  'it-CH': {
    'num.addsub1000.mental.prompt.complete': 'Completa: {eq}',
    'num.addsub1000.mental.prompt.complete.spoken': '{a} più quanto fa {sum}?',
    'num.addsub1000.mental.step.like':
      'Calcola con le {place, select, hundreds {centinaia} other {decine}} come con le unità: {fact}',
    'num.addsub1000.mental.step.keep':
      '{place, select, hundreds {Le decine e le unità restano uguali} other {Le centinaia e le unità restano uguali}}: {eq}',
    'num.addsub1000.mental.step.to-full':
      '{dir, select, up {Prima fino {place, select, hundred {al centinaio intero} other {alla decina intera}}} other {Prima indietro fino {place, select, hundred {al centinaio intero} other {alla decina intera}}}}: {eq}',
    'num.addsub1000.mental.step.rest':
      '{dir, select, up {Poi ancora {rest} in più} other {Poi ancora {rest} in meno}}: {eq}',
    'num.addsub1000.mental.step.from-full':
      '{a} è {place, select, hundred {un centinaio intero} other {una decina intera}}: {eq}',
    'num.addsub1000.mental.step.ones-later':
      '{u, plural, one {Lascia prima da parte l’unità} other {Lascia prima da parte le # unità}}: {eq}',
    'num.addsub1000.mental.step.ones-back':
      '{u, plural, one {Poi aggiungi l’unità} other {Poi aggiungi le # unità}}: {eq}',
    'num.addsub1000.mental.step.count-up': 'Quanto manca da {a} a {sum}? Conta in avanti.',
    'num.addsub1000.mental.step.jump': 'Da {from} a {to}: {eq}',
    'num.addsub1000.mental.step.together': 'In tutto: {eq}',
    'num.addsub1000.mental.step.missing': '{b, plural, one {Manca #} other {Mancano #}}: {eq}',
    'num.addsub1000.mental.step.hundreds-first': 'Togli prima le centinaia: {eq}',
    'num.addsub1000.mental.hint.like':
      'Calcola con le {place, select, hundreds {centinaia} other {decine}} come con le unità.',
    'num.addsub1000.mental.hint.fact': 'Quanto fa {expr}?',
    'num.addsub1000.mental.hint.full':
      '{dir, select, up {Arriva prima {place, select, hundred {al centinaio intero} other {alla decina intera}}.} other {Torna prima indietro {place, select, hundred {al centinaio intero} other {alla decina intera}}.}}',
    'num.addsub1000.mental.hint.split': 'Scomponi {b} in {first} e {rest}.',
    'num.addsub1000.mental.hint.ones-later':
      '{u, plural, one {Lascia prima da parte l’unità.} other {Lascia prima da parte le # unità.}}',
    'num.addsub1000.mental.hint.count-up':
      'Quanto manca da {a} a {sum}? Arriva prima al prossimo centinaio.',
    'num.addsub1000.mental.hint.thousand': 'Togli prima le centinaia, poi le decine.',
    'num.addsub1000.mental.feedback.place-shifted':
      '{b} {k, plural, one {è} other {sono}} {place, select, hundreds {{k, plural, one {# centinaio} other {# centinaia}}} other {{k, plural, one {# decina} other {# decine}}}}. Calcolale con le {place, select, hundreds {centinaia} other {decine}}, non una posizione più a destra.',
    'num.addsub1000.mental.feedback.hundred-dropped':
      'Le decine superano {hundred}. Allora anche il centinaio aumenta di 1.',
    'num.addsub1000.mental.feedback.hundred-not-reduced':
      'Le decine scendono sotto {hundred}. Allora anche il centinaio diminuisce di 1.',
  },
  en: {
    'num.addsub1000.mental.prompt.complete': 'Find the missing number: {eq}',
    'num.addsub1000.mental.prompt.complete.spoken': '{a} plus what makes {sum}?',
    'num.addsub1000.mental.step.like':
      'Work with the {place, select, hundreds {hundreds} other {tens}} as if they were ones: {fact}',
    'num.addsub1000.mental.step.keep':
      '{place, select, hundreds {The tens and the ones stay the same} other {The hundreds and the ones stay the same}}: {eq}',
    'num.addsub1000.mental.step.to-full':
      '{dir, select, up {First up to the full {place, select, hundred {hundred} other {ten}}} other {First back to the full {place, select, hundred {hundred} other {ten}}}}: {eq}',
    'num.addsub1000.mental.step.rest':
      '{dir, select, up {Then {rest} more} other {Then {rest} less}}: {eq}',
    'num.addsub1000.mental.step.from-full':
      '{a} is a full {place, select, hundred {hundred} other {ten}}: {eq}',
    'num.addsub1000.mental.step.ones-later':
      '{u, plural, one {Leave out the 1 one first} other {Leave out the # ones first}}: {eq}',
    'num.addsub1000.mental.step.ones-back':
      '{u, plural, one {Then add the 1 one back} other {Then add the # ones back}}: {eq}',
    'num.addsub1000.mental.step.count-up': 'How much is missing from {a} to {sum}? Count up.',
    'num.addsub1000.mental.step.jump': 'From {from} to {to}: {eq}',
    'num.addsub1000.mental.step.together': 'Together: {eq}',
    'num.addsub1000.mental.step.missing': '{b} is missing: {eq}',
    'num.addsub1000.mental.step.hundreds-first': 'Take away the hundreds first: {eq}',
    'num.addsub1000.mental.hint.like':
      'Work with the {place, select, hundreds {hundreds} other {tens}} as if they were ones.',
    'num.addsub1000.mental.hint.fact': 'What is {expr}?',
    'num.addsub1000.mental.hint.full':
      '{dir, select, up {Go up to the full {place, select, hundred {hundred} other {ten}} first.} other {Go back to the full {place, select, hundred {hundred} other {ten}} first.}}',
    'num.addsub1000.mental.hint.split': 'Split {b} into {first} and {rest}.',
    'num.addsub1000.mental.hint.ones-later':
      '{u, plural, one {Leave out the 1 one first.} other {Leave out the # ones first.}}',
    'num.addsub1000.mental.hint.count-up':
      'How much is missing from {a} to {sum}? Go to the next hundred first.',
    'num.addsub1000.mental.hint.thousand': 'Take away the hundreds first, then the tens.',
    'num.addsub1000.mental.feedback.place-shifted':
      '{b} is {place, select, hundreds {{k, plural, one {# hundred} other {# hundreds}}} other {{k, plural, one {# ten} other {# tens}}}}. Work them out with the {place, select, hundreds {hundreds} other {tens}}, not one place further right.',
    'num.addsub1000.mental.feedback.hundred-dropped':
      'The tens go past {hundred}. Then the hundreds go up by 1 too.',
    'num.addsub1000.mental.feedback.hundred-not-reduced':
      'The tens go below {hundred}. Then the hundreds go down by 1 too.',
  },
  rm: {
    'num.addsub1000.mental.prompt.complete': 'Cumpletta: {eq}',
    'num.addsub1000.mental.prompt.complete.spoken': '{a} plus quant dat {sum}?',
    'num.addsub1000.mental.step.like':
      'Quinta cun las {place, select, hundreds {tschientainas} other {dieschinas}} sco cun unitads: {fact}',
    'num.addsub1000.mental.step.keep':
      '{place, select, hundreds {Las dieschinas e las unitads restan tuttina} other {Las tschientainas e las unitads restan tuttina}}: {eq}',
    'num.addsub1000.mental.step.to-full':
      '{dir, select, up {L’emprim fin la {place, select, hundred {tschientaina} other {dieschina}} entira} other {L’emprim enavos fin la {place, select, hundred {tschientaina} other {dieschina}} entira}}: {eq}',
    'num.addsub1000.mental.step.rest':
      '{dir, select, up {Lura anc {rest} dapli} other {Lura anc {rest} damain}}: {eq}',
    'num.addsub1000.mental.step.from-full':
      '{a} è ina {place, select, hundred {tschientaina} other {dieschina}} entira: {eq}',
    'num.addsub1000.mental.step.ones-later':
      '{u, plural, one {Lascha l’emprim davent l’unitad} other {Lascha l’emprim davent las # unitads}}: {eq}',
    'num.addsub1000.mental.step.ones-back':
      '{u, plural, one {Lura vegn l’unitad puspè vitiers} other {Lura vegnan las # unitads puspè vitiers}}: {eq}',
    'num.addsub1000.mental.step.count-up': 'Quant manca da {a} fin {sum}? Dumbra vinavant.',
    'num.addsub1000.mental.step.jump': 'Da {from} fin {to}: {eq}',
    'num.addsub1000.mental.step.together': 'Ensemen: {eq}',
    'num.addsub1000.mental.step.missing': 'I mancan {b}: {eq}',
    'num.addsub1000.mental.step.hundreds-first': 'Prenda l’emprim davent las tschientainas: {eq}',
    'num.addsub1000.mental.hint.like':
      'Quinta cun las {place, select, hundreds {tschientainas} other {dieschinas}} sco cun unitads.',
    'num.addsub1000.mental.hint.fact': 'Quant fa {expr}?',
    'num.addsub1000.mental.hint.full':
      '{dir, select, up {Va l’emprim fin la {place, select, hundred {tschientaina} other {dieschina}} entira.} other {Va l’emprim enavos fin la {place, select, hundred {tschientaina} other {dieschina}} entira.}}',
    'num.addsub1000.mental.hint.split': 'Decumpona {b} en {first} e {rest}.',
    'num.addsub1000.mental.hint.ones-later':
      '{u, plural, one {Lascha l’emprim davent l’unitad.} other {Lascha l’emprim davent las # unitads.}}',
    'num.addsub1000.mental.hint.count-up':
      'Quant manca da {a} fin {sum}? Va l’emprim fin la proxima tschientaina.',
    'num.addsub1000.mental.hint.thousand':
      'Prenda l’emprim davent las tschientainas, lura las dieschinas.',
    'num.addsub1000.mental.feedback.place-shifted':
      '{b} èn {place, select, hundreds {{k, plural, one {# tschientaina} other {# tschientainas}}} other {{k, plural, one {# dieschina} other {# dieschinas}}}}. Quinta cun ellas tar las {place, select, hundreds {tschientainas} other {dieschinas}}, betg ina posiziun pli a dretga.',
    'num.addsub1000.mental.feedback.hundred-dropped':
      'Las dieschinas van sur {hundred} ora. Lura daventa er la tschientaina 1 pli gronda.',
    'num.addsub1000.mental.feedback.hundred-not-reduced':
      'Las dieschinas van sut {hundred}. Lura daventa er la tschientaina 1 pli pitschna.',
  },
}
