/**
 * Messages of `num.addsub100.tens`, `num.add100.nocross` and `num.sub100.nocross`
 * (whole tens, no crossing). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const tensMessages: Messages = {
  'de-CH': {
    'num.addsub100.tens.step.tens':
      '{op, select, add {{ka} Zehner und {kb} Zehner sind {kx} Zehner} other {{ka} Zehner minus {kb} Zehner sind {kx} Zehner}}, so wie {fact}.',
    'num.addsub100.tens.step.result': 'Also: {eq}',
    'num.addsub100.tens.step.ones-stay':
      'Die Einerziffer {u} von {a} bleibt gleich. Nur die Zehner ändern sich.',
    'num.addsub100.tens.step.to-ten': 'Mit {b} kommst du von {a} genau auf {ten}, denn {fact}.',
    'num.addsub100.tens.step.down-to-ten':
      'Nimm alle Einer von {a} weg. Dann bleibt der volle Zehner {ten}.',
    'num.addsub100.tens.step.from-ten': 'Nimm {b} von einem Zehner weg: {fact}.',
    'num.addsub100.tens.step.from-ten-rest':
      '{k, plural, one {Dazu kommt noch 1 voller Zehner.} other {Dazu kommen noch # volle Zehner.}} Also: {eq}',
    'num.addsub100.tens.hint.fact': 'Wie viel ist {expr}?',
    'num.addsub100.tens.hint.like-ones': 'Rechne mit Zehnern wie mit Einern.',
    'num.addsub100.tens.hint.ones-stay': 'Die Einer bleiben gleich. Rechne nur mit den Zehnern.',
    'num.addsub100.tens.hint.to-ten': 'Welcher volle Zehner kommt nach {a}?',
    'num.addsub100.tens.hint.down': 'Du nimmst alle Einer weg.',
    'num.addsub100.tens.hint.which-ten': 'Welcher volle Zehner steckt in {a}?',
    'num.addsub100.tens.hint.break': 'Nimm die Zahl von einem vollen Zehner weg.',
    'num.addsub100.tens.feedback.tens-as-ones':
      'In {b} steht die {k} für {k} Zehner. Rechne mit {tens}, nicht mit {k}.',
    'num.addsub100.tens.lesson.analogy':
      '4 Stangen und 3 Stangen sind 7 Stangen. Jede Stange ist ein Zehner. Du rechnest mit Zehnern wie mit Einern: {fact}, also {eq}.',
    'num.addsub100.tens.lesson.plus-tens':
      'Bei 47 plus 30 kommen 3 Zehner dazu. Die 7 Einer bleiben. 4 Zehner und 3 Zehner sind 7 Zehner. Also {eq}.',

    'num.add100.nocross.step.ones': 'Rechne zuerst die Einer: {eq}',
    'num.add100.nocross.step.tens-stay':
      '{k, plural, one {Der Zehner bleibt.} other {Die # Zehner bleiben.}} Also: {eq}',
    'num.add100.nocross.step.tens':
      'Zerlege {b} in {tens} und {v}. Rechne zuerst plus {tens}: {eq}',
    'num.add100.nocross.hint.ones': 'Rechne nur mit den Einern. Die Zehner bleiben.',
    'num.add100.nocross.hint.split': 'Zerlege {b} in {tens} und {v}.',
    'num.add100.nocross.hint.tens': 'Rechne zuerst {expr}. Dann noch plus {v}.',
    'num.add100.nocross.lesson.ones':
      '43 plus 5: Nur die Einer ändern sich. 3 und 5 sind 8. Die 4 Zehner bleiben. Also {eq}.',
    'num.add100.nocross.lesson.split':
      '43 plus 25: Zerlege 25 in 20 und 5. Spring zuerst 20 weiter: von 43 auf 63. Dann noch 5: von 63 auf 68. Also {eq}.',
    'num.sub100.nocross.step.ones': 'Nimm zuerst bei den Einern weg: {eq}',
    'num.sub100.nocross.hint.ones': 'Nimm nur bei den Einern weg. Die Zehner bleiben.',
    'num.sub100.nocross.hint.close':
      'Die Zahlen liegen nah beieinander. Wie weit ist es von {s} bis {m}?',
    'num.sub100.nocross.lesson.steps':
      '67 minus 25: Nimm zuerst 20 weg: von 67 zurück auf 47. Dann noch 5: von 47 zurück auf 42. Also {eq}.',
    'num.sub100.nocross.lesson.check': 'Probe mit der Umkehraufgabe: {eq}. Das stimmt.',
  },
  'fr-CH': {
    'num.addsub100.tens.step.tens':
      '{op, select, add {{ka, plural, one {# dizaine} other {# dizaines}} et {kb, plural, one {# dizaine} other {# dizaines}}, ça fait {kx, plural, one {# dizaine} other {# dizaines}}} other {{ka, plural, one {# dizaine} other {# dizaines}} moins {kb, plural, one {# dizaine} other {# dizaines}}, ça fait {kx, plural, one {# dizaine} other {# dizaines}}}}, comme {fact}.',
    'num.addsub100.tens.step.result': `Donc${NBSP}: {eq}`,
    'num.addsub100.tens.step.ones-stay':
      'Le chiffre des unités {u} de {a} reste le même. Seules les dizaines changent.',
    'num.addsub100.tens.step.to-ten': 'Avec {b}, tu vas de {a} juste à {ten}, car {fact}.',
    'num.addsub100.tens.step.down-to-ten':
      'Enlève toutes les unités de {a}. Il reste la dizaine entière {ten}.',
    'num.addsub100.tens.step.from-ten': `Enlève {b} d’une dizaine${NBSP}: {fact}.`,
    'num.addsub100.tens.step.from-ten-rest': `{k, plural, one {Il reste encore 1 dizaine entière.} other {Il reste encore # dizaines entières.}} Donc${NBSP}: {eq}`,
    'num.addsub100.tens.hint.fact': `Combien font {expr}${NNBSP}?`,
    'num.addsub100.tens.hint.like-ones': 'Calcule avec les dizaines comme avec les unités.',
    'num.addsub100.tens.hint.ones-stay':
      'Les unités restent les mêmes. Calcule seulement avec les dizaines.',
    'num.addsub100.tens.hint.to-ten': `Quelle dizaine entière vient après {a}${NNBSP}?`,
    'num.addsub100.tens.hint.down': 'Tu enlèves toutes les unités.',
    'num.addsub100.tens.hint.which-ten': `Quelle dizaine entière y a-t-il dans {a}${NNBSP}?`,
    'num.addsub100.tens.hint.break': 'Enlève le nombre d’une dizaine entière.',
    'num.addsub100.tens.feedback.tens-as-ones':
      'Dans {b}, le chiffre {k} vaut {k, plural, one {# dizaine} other {# dizaines}}. Calcule avec {tens}, pas avec {k}.',
    'num.addsub100.tens.lesson.analogy': `4 barres et 3 barres, ça fait 7 barres. Chaque barre est une dizaine. Tu calcules avec les dizaines comme avec les unités${NBSP}: {fact}, donc {eq}.`,
    'num.addsub100.tens.lesson.plus-tens': `47 plus 30${NBSP}: 3 dizaines s’ajoutent. Les 7 unités restent. 4 dizaines et 3 dizaines font 7 dizaines. Donc {eq}.`,

    'num.add100.nocross.step.ones': `Calcule d’abord les unités${NBSP}: {eq}`,
    'num.add100.nocross.step.tens-stay': `{k, plural, one {La dizaine reste.} other {Les # dizaines restent.}} Donc${NBSP}: {eq}`,
    'num.add100.nocross.step.tens': `Décompose {b} en {tens} et {v}. Ajoute d’abord {tens}${NBSP}: {eq}`,
    'num.add100.nocross.hint.ones': 'Calcule seulement avec les unités. Les dizaines restent.',
    'num.add100.nocross.hint.split': 'Décompose {b} en {tens} et {v}.',
    'num.add100.nocross.hint.tens': 'Calcule d’abord {expr}. Puis ajoute encore {v}.',
    'num.add100.nocross.lesson.ones': `43 plus 5${NBSP}: seules les unités changent. 3 et 5 font 8. Les 4 dizaines restent. Donc {eq}.`,
    'num.add100.nocross.lesson.split': `43 plus 25${NBSP}: décompose 25 en 20 et 5. Saute d’abord de 20${NBSP}: de 43 à 63. Puis encore 5${NBSP}: de 63 à 68. Donc {eq}.`,
    'num.sub100.nocross.step.ones': `Enlève d’abord aux unités${NBSP}: {eq}`,
    'num.sub100.nocross.hint.ones': 'Enlève seulement aux unités. Les dizaines restent.',
    'num.sub100.nocross.hint.close': `Les nombres sont proches. Combien y a-t-il de {s} à {m}${NNBSP}?`,
    'num.sub100.nocross.lesson.steps': `67 moins 25${NBSP}: enlève d’abord 20, de 67 tu reviens à 47. Puis encore 5, de 47 tu reviens à 42. Donc {eq}.`,
    'num.sub100.nocross.lesson.check': `Vérification avec le calcul inverse${NBSP}: {eq}. C’est juste.`,
  },
  'it-CH': {
    'num.addsub100.tens.step.tens':
      '{op, select, add {{ka, plural, one {# decina} other {# decine}} e {kb, plural, one {# decina} other {# decine}} fanno {kx, plural, one {# decina} other {# decine}}} other {{ka, plural, one {# decina} other {# decine}} meno {kb, plural, one {# decina} other {# decine}} fanno {kx, plural, one {# decina} other {# decine}}}}, come {fact}.',
    'num.addsub100.tens.step.result': 'Quindi: {eq}',
    'num.addsub100.tens.step.ones-stay':
      'La cifra delle unità {u} di {a} resta uguale. Cambiano solo le decine.',
    'num.addsub100.tens.step.to-ten': 'Con {b} vai da {a} giusto a {ten}, perché {fact}.',
    'num.addsub100.tens.step.down-to-ten':
      'Togli tutte le unità di {a}. Resta la decina intera {ten}.',
    'num.addsub100.tens.step.from-ten': 'Togli {b} da una decina: {fact}.',
    'num.addsub100.tens.step.from-ten-rest':
      '{k, plural, one {Resta ancora 1 decina intera.} other {Restano ancora # decine intere.}} Quindi: {eq}',
    'num.addsub100.tens.hint.fact': 'Quanto fa {expr}?',
    'num.addsub100.tens.hint.like-ones': 'Calcola con le decine come con le unità.',
    'num.addsub100.tens.hint.ones-stay': 'Le unità restano uguali. Calcola solo con le decine.',
    'num.addsub100.tens.hint.to-ten': 'Quale decina intera viene dopo {a}?',
    'num.addsub100.tens.hint.down': 'Togli tutte le unità.',
    'num.addsub100.tens.hint.which-ten': 'Quale decina intera c’è in {a}?',
    'num.addsub100.tens.hint.break': 'Togli il numero da una decina intera.',
    'num.addsub100.tens.feedback.tens-as-ones':
      'In {b} la cifra {k} vale {k, plural, one {# decina} other {# decine}}. Calcola con {tens}, non con {k}.',
    'num.addsub100.tens.lesson.analogy':
      '4 barrette e 3 barrette fanno 7 barrette. Ogni barretta è una decina. Calcoli con le decine come con le unità: {fact}, quindi {eq}.',
    'num.addsub100.tens.lesson.plus-tens':
      '47 più 30: si aggiungono 3 decine. Le 7 unità restano. 4 decine e 3 decine fanno 7 decine. Quindi {eq}.',

    'num.add100.nocross.step.ones': 'Calcola prima le unità: {eq}',
    'num.add100.nocross.step.tens-stay':
      '{k, plural, one {La decina resta.} other {Le # decine restano.}} Quindi: {eq}',
    'num.add100.nocross.step.tens': 'Scomponi {b} in {tens} e {v}. Aggiungi prima {tens}: {eq}',
    'num.add100.nocross.hint.ones': 'Calcola solo con le unità. Le decine restano.',
    'num.add100.nocross.hint.split': 'Scomponi {b} in {tens} e {v}.',
    'num.add100.nocross.hint.tens': 'Calcola prima {expr}. Poi aggiungi ancora {v}.',
    'num.add100.nocross.lesson.ones':
      '43 più 5: cambiano solo le unità. 3 e 5 fanno 8. Le 4 decine restano. Quindi {eq}.',
    'num.add100.nocross.lesson.split':
      '43 più 25: scomponi 25 in 20 e 5. Salta prima di 20: da 43 a 63. Poi ancora 5: da 63 a 68. Quindi {eq}.',
    'num.sub100.nocross.step.ones': 'Togli prima dalle unità: {eq}',
    'num.sub100.nocross.hint.ones': 'Togli solo dalle unità. Le decine restano.',
    'num.sub100.nocross.hint.close': 'I numeri sono vicini. Quanto c’è da {s} a {m}?',
    'num.sub100.nocross.lesson.steps':
      '67 meno 25: togli prima 20, da 67 torni a 47. Poi ancora 5, da 47 torni a 42. Quindi {eq}.',
    'num.sub100.nocross.lesson.check': 'Prova con l’operazione inversa: {eq}. È giusto.',
  },
  en: {
    'num.addsub100.tens.step.tens':
      '{op, select, add {{ka, plural, one {# ten} other {# tens}} and {kb, plural, one {# ten} other {# tens}} make {kx, plural, one {# ten} other {# tens}}} other {{ka, plural, one {# ten} other {# tens}} minus {kb, plural, one {# ten} other {# tens}} leave {kx, plural, one {# ten} other {# tens}}}}, just like {fact}.',
    'num.addsub100.tens.step.result': 'So: {eq}',
    'num.addsub100.tens.step.ones-stay':
      'The ones digit {u} of {a} stays the same. Only the tens change.',
    'num.addsub100.tens.step.to-ten': '{b} takes you from {a} exactly to {ten}, because {fact}.',
    'num.addsub100.tens.step.down-to-ten':
      'Take away all the ones of {a}. The whole ten {ten} is left.',
    'num.addsub100.tens.step.from-ten': 'Take {b} from one ten: {fact}.',
    'num.addsub100.tens.step.from-ten-rest':
      '{k, plural, one {1 whole ten is still there.} other {# whole tens are still there.}} So: {eq}',
    'num.addsub100.tens.hint.fact': 'What is {expr}?',
    'num.addsub100.tens.hint.like-ones': 'Work with tens just as with ones.',
    'num.addsub100.tens.hint.ones-stay': 'The ones stay the same. Work only with the tens.',
    'num.addsub100.tens.hint.to-ten': 'Which whole ten comes after {a}?',
    'num.addsub100.tens.hint.down': 'You take away all the ones.',
    'num.addsub100.tens.hint.which-ten': 'Which whole ten is in {a}?',
    'num.addsub100.tens.hint.break': 'Take the number away from a whole ten.',
    'num.addsub100.tens.feedback.tens-as-ones':
      'In {b} the digit {k} stands for {k, plural, one {# ten} other {# tens}}. Work with {tens}, not with {k}.',
    'num.addsub100.tens.lesson.analogy':
      '4 rods and 3 rods make 7 rods. Each rod is a ten. You work with tens just as with ones: {fact}, so {eq}.',
    'num.addsub100.tens.lesson.plus-tens':
      '47 plus 30: 3 tens are added. The 7 ones stay. 4 tens and 3 tens make 7 tens. So {eq}.',

    'num.add100.nocross.step.ones': 'Add the ones first: {eq}',
    'num.add100.nocross.step.tens-stay':
      '{k, plural, one {The ten stays.} other {The # tens stay.}} So: {eq}',
    'num.add100.nocross.step.tens': 'Split {b} into {tens} and {v}. Add {tens} first: {eq}',
    'num.add100.nocross.hint.ones': 'Work only with the ones. The tens stay.',
    'num.add100.nocross.hint.split': 'Split {b} into {tens} and {v}.',
    'num.add100.nocross.hint.tens': 'Work out {expr} first. Then add {v} more.',
    'num.add100.nocross.lesson.ones':
      '43 plus 5: only the ones change. 3 and 5 make 8. The 4 tens stay. So {eq}.',
    'num.add100.nocross.lesson.split':
      '43 plus 25: split 25 into 20 and 5. First jump 20 on: from 43 to 63. Then 5 more: from 63 to 68. So {eq}.',
    'num.sub100.nocross.step.ones': 'Take away from the ones first: {eq}',
    'num.sub100.nocross.hint.ones': 'Take away only from the ones. The tens stay.',
    'num.sub100.nocross.hint.close':
      'The numbers are close together. How far is it from {s} to {m}?',
    'num.sub100.nocross.lesson.steps':
      '67 minus 25: first take away 20, from 67 back to 47. Then 5 more, from 47 back to 42. So {eq}.',
    'num.sub100.nocross.lesson.check': 'Check with the inverse task: {eq}. That is right.',
  },
  rm: {
    'num.addsub100.tens.step.tens':
      '{op, select, add {{ka, plural, one {# dieschina} other {# dieschinas}} e {kb, plural, one {# dieschina} other {# dieschinas}} fan {kx, plural, one {# dieschina} other {# dieschinas}}} other {{ka, plural, one {# dieschina} other {# dieschinas}} minus {kb, plural, one {# dieschina} other {# dieschinas}} fan {kx, plural, one {# dieschina} other {# dieschinas}}}}, sco {fact}.',
    'num.addsub100.tens.step.result': 'Pia: {eq}',
    'num.addsub100.tens.step.ones-stay':
      'La cifra da las unitads {u} da {a} resta la medema. Mo las dieschinas sa midan.',
    'num.addsub100.tens.step.to-ten':
      'Cun {b} arrivas ti da {a} exact sin {ten}, perquai che {fact}.',
    'num.addsub100.tens.step.down-to-ten':
      'Prenda davent tut las unitads da {a}. I resta la dieschina entira {ten}.',
    'num.addsub100.tens.step.from-ten': 'Prenda {b} davent dad ina dieschina: {fact}.',
    'num.addsub100.tens.step.from-ten-rest':
      '{k, plural, one {I resta anc 1 dieschina entira.} other {I restan anc # dieschinas entiras.}} Pia: {eq}',
    'num.addsub100.tens.hint.fact': 'Quant fa {expr}?',
    'num.addsub100.tens.hint.like-ones': 'Quinta cun las dieschinas sco cun las unitads.',
    'num.addsub100.tens.hint.ones-stay':
      'Las unitads restan las medemas. Quinta mo cun las dieschinas.',
    'num.addsub100.tens.hint.to-ten': 'Tge dieschina entira vegn suenter {a}?',
    'num.addsub100.tens.hint.down': 'Ti prendas davent tut las unitads.',
    'num.addsub100.tens.hint.which-ten': 'Tge dieschina entira è en {a}?',
    'num.addsub100.tens.hint.break': 'Prenda il dumber davent dad ina dieschina entira.',
    'num.addsub100.tens.feedback.tens-as-ones':
      'En {b} stat la cifra {k} per {k, plural, one {# dieschina} other {# dieschinas}}. Quinta cun {tens}, betg cun {k}.',
    'num.addsub100.tens.lesson.analogy':
      '4 stangas e 3 stangas fan 7 stangas. Mintga stanga è ina dieschina. Ti quintas cun las dieschinas sco cun las unitads: {fact}, pia {eq}.',
    'num.addsub100.tens.lesson.plus-tens':
      '47 plus 30: i vegnan vitiers 3 dieschinas. Las 7 unitads restan. 4 dieschinas e 3 dieschinas fan 7 dieschinas. Pia {eq}.',

    'num.add100.nocross.step.ones': 'Quinta l’emprim las unitads: {eq}',
    'num.add100.nocross.step.tens-stay':
      '{k, plural, one {La dieschina resta.} other {Las # dieschinas restan.}} Pia: {eq}',
    'num.add100.nocross.step.tens':
      'Decumpona {b} en {tens} e {v}. Quinta l’emprim plus {tens}: {eq}',
    'num.add100.nocross.hint.ones': 'Quinta mo cun las unitads. Las dieschinas restan.',
    'num.add100.nocross.hint.split': 'Decumpona {b} en {tens} e {v}.',
    'num.add100.nocross.hint.tens': 'Quinta l’emprim {expr}. Lura anc plus {v}.',
    'num.add100.nocross.lesson.ones':
      '43 plus 5: mo las unitads sa midan. 3 e 5 fan 8. Las 4 dieschinas restan. Pia {eq}.',
    'num.add100.nocross.lesson.split':
      '43 plus 25: decumpona 25 en 20 e 5. Siglia l’emprim 20 vinavant: da 43 sin 63. Lura anc 5: da 63 sin 68. Pia {eq}.',
    'num.sub100.nocross.step.ones': 'Prenda l’emprim davent tar las unitads: {eq}',
    'num.sub100.nocross.hint.ones': 'Prenda davent mo tar las unitads. Las dieschinas restan.',
    'num.sub100.nocross.hint.close':
      'Ils dumbers èn datiers in da l’auter. Quant lunsch èsi da {s} fin {m}?',
    'num.sub100.nocross.lesson.steps':
      '67 minus 25: prenda l’emprim davent 20, da 67 enavos sin 47. Lura anc 5, da 47 enavos sin 42. Pia {eq}.',
    'num.sub100.nocross.lesson.check': 'Cumprova cun l’operaziun inversa: {eq}. Quai è correct.',
  },
}
