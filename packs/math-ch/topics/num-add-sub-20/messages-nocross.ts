/** Messages of `num.add20.nocross` and `num.sub20.nocross`. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const noCrossMessages: Messages = {
  'de-CH': {
    'num.add20.nocross.step.ten': 'Ein voller Zehner und {u} Einer: {eq}',
    'num.add20.nocross.step.ones': 'Rechne zuerst mit den Einern: {eq}',
    'num.add20.nocross.step.ten-stays': 'Der Zehner bleibt: {eq}',
    'num.add20.nocross.hint.ten': 'Der Zehner bleibt. Rechne mit den Einern.',
    'num.add20.nocross.hint.ones': 'Rechne zuerst {expr}. Dann kommt der Zehner dazu.',
    'num.add20.nocross.hint.full': '10 ist ein voller Zehner.',
    'num.add20.nocross.hint.teen': 'Ein Zehner und {u} Einer: Wie heisst die Zahl?',
    'num.add20.nocross.lesson.explain':
      'Du kennst {small}. Bei {big} bleibt der Zehner. Die Einer rechnest du gleich.',

    'num.sub20.nocross.step.minus-ten': 'Nimm den Zehner weg. Es bleiben die Einer: {eq}',
    'num.sub20.nocross.step.all-ones':
      '{u, plural, one {Nimm den # Einer weg.} other {Nimm alle # Einer weg.}} Der volle Zehner bleibt: {eq}',
    'num.sub20.nocross.step.ten-first': 'Nimm zuerst den Zehner weg: {eq}',
    'num.sub20.nocross.step.then': 'Dann noch {v} weg: {eq}. Also ist {result}.',
    'num.sub20.nocross.hint.minus-ten': 'Nimm den vollen Zehner weg.',
    'num.sub20.nocross.hint.ones-left': 'Wie viele Einer hat {a}?',
    'num.sub20.nocross.hint.then': 'Rechne dann {expr}.',
  },
  'fr-CH': {
    'num.add20.nocross.step.ten': `Une dizaine complète et {u, plural, one {# unité} other {# unités}}${NBSP}: {eq}`,
    'num.add20.nocross.step.ones': `Calcule d’abord avec les unités${NBSP}: {eq}`,
    'num.add20.nocross.step.ten-stays': `La dizaine reste${NBSP}: {eq}`,
    'num.add20.nocross.hint.ten': 'La dizaine reste. Calcule avec les unités.',
    'num.add20.nocross.hint.ones': 'Calcule d’abord {expr}. Puis ajoute la dizaine.',
    'num.add20.nocross.hint.full': '10, c’est une dizaine complète.',
    'num.add20.nocross.hint.teen': `Une dizaine et {u, plural, one {# unité} other {# unités}}${NBSP}: quel est ce nombre${NNBSP}?`,
    'num.add20.nocross.lesson.explain':
      'Tu connais {small}. Dans {big}, la dizaine reste. Les unités se calculent de la même façon.',

    'num.sub20.nocross.step.minus-ten': `Enlève la dizaine. Il reste les unités${NBSP}: {eq}`,
    'num.sub20.nocross.step.all-ones': `{u, plural, one {Enlève l’unité.} other {Enlève les # unités.}} La dizaine complète reste${NBSP}: {eq}`,
    'num.sub20.nocross.step.ten-first': `Enlève d’abord la dizaine${NBSP}: {eq}`,
    'num.sub20.nocross.step.then': `Puis enlève encore {v}${NBSP}: {eq}. Donc {result}.`,
    'num.sub20.nocross.hint.minus-ten': 'Enlève la dizaine complète.',
    'num.sub20.nocross.hint.ones-left': `Combien d’unités a {a}${NNBSP}?`,
    'num.sub20.nocross.hint.then': 'Calcule ensuite {expr}.',
  },
  'it-CH': {
    'num.add20.nocross.step.ten': 'Una decina piena e {u} unità: {eq}',
    'num.add20.nocross.step.ones': 'Prima calcola con le unità: {eq}',
    'num.add20.nocross.step.ten-stays': 'La decina resta: {eq}',
    'num.add20.nocross.hint.ten': 'La decina resta. Calcola con le unità.',
    'num.add20.nocross.hint.ones': 'Prima calcola {expr}. Poi aggiungi la decina.',
    'num.add20.nocross.hint.full': '10 è una decina piena.',
    'num.add20.nocross.hint.teen': 'Una decina e {u} unità: che numero è?',
    'num.add20.nocross.lesson.explain':
      'Conosci {small}. In {big} la decina resta. Le unità si calcolano allo stesso modo.',

    'num.sub20.nocross.step.minus-ten': 'Togli la decina. Restano le unità: {eq}',
    'num.sub20.nocross.step.all-ones':
      '{u, plural, one {Togli l’unità.} other {Togli tutte le # unità.}} Resta la decina piena: {eq}',
    'num.sub20.nocross.step.ten-first': 'Prima togli la decina: {eq}',
    'num.sub20.nocross.step.then': 'Poi togli ancora {v}: {eq}. Quindi {result}.',
    'num.sub20.nocross.hint.minus-ten': 'Togli la decina piena.',
    'num.sub20.nocross.hint.ones-left': 'Quante unità ha {a}?',
    'num.sub20.nocross.hint.then': 'Poi calcola {expr}.',
  },
  en: {
    'num.add20.nocross.step.ten': 'A full ten and {u, plural, one {# one} other {# ones}}: {eq}',
    'num.add20.nocross.step.ones': 'Work with the ones first: {eq}',
    'num.add20.nocross.step.ten-stays': 'The ten stays: {eq}',
    'num.add20.nocross.hint.ten': 'The ten stays. Work with the ones.',
    'num.add20.nocross.hint.ones': 'Work out {expr} first. Then the ten comes back.',
    'num.add20.nocross.hint.full': '10 is a full ten.',
    'num.add20.nocross.hint.teen':
      'One ten and {u, plural, one {# one} other {# ones}}: which number is it?',
    'num.add20.nocross.lesson.explain':
      'You know {small}. In {big} the ten stays. The ones work the same way.',

    'num.sub20.nocross.step.minus-ten': 'Take the ten away. The ones are left: {eq}',
    'num.sub20.nocross.step.all-ones':
      '{u, plural, one {Take the one away.} other {Take all # ones away.}} The full ten stays: {eq}',
    'num.sub20.nocross.step.ten-first': 'Take the ten away first: {eq}',
    'num.sub20.nocross.step.then': 'Then take {v} more away: {eq}. So {result}.',
    'num.sub20.nocross.hint.minus-ten': 'Take the full ten away.',
    'num.sub20.nocross.hint.ones-left': 'How many ones does {a} have?',
    'num.sub20.nocross.hint.then': 'Then work out {expr}.',
  },
  rm: {
    'num.add20.nocross.step.ten':
      'Ina diesch plaina ed {u, plural, one {# unitad} other {# unitads}}: {eq}',
    'num.add20.nocross.step.ones': 'Quinta l’emprim cun las unitads: {eq}',
    'num.add20.nocross.step.ten-stays': 'La diesch resta: {eq}',
    'num.add20.nocross.hint.ten': 'La diesch resta. Quinta cun las unitads.',
    'num.add20.nocross.hint.ones': 'Quinta l’emprim {expr}. Lura vegn la diesch vitiers.',
    'num.add20.nocross.hint.full': '10 è ina diesch plaina.',
    'num.add20.nocross.hint.teen':
      'Ina diesch ed {u, plural, one {# unitad} other {# unitads}}: Tge dumber è quai?',
    'num.add20.nocross.lesson.explain':
      'Ti enconuschas {small}. Tar {big} resta la diesch. Las unitads quintas ti medemamain.',

    'num.sub20.nocross.step.minus-ten': 'Prenda davent la diesch. I restan las unitads: {eq}',
    'num.sub20.nocross.step.all-ones':
      '{u, plural, one {Prenda davent l’unitad.} other {Prenda davent tut las # unitads.}} La diesch plaina resta: {eq}',
    'num.sub20.nocross.step.ten-first': 'Prenda l’emprim davent la diesch: {eq}',
    'num.sub20.nocross.step.then': 'Lura prenda anc {v} davent: {eq}. Pia: {result}.',
    'num.sub20.nocross.hint.minus-ten': 'Prenda davent la diesch plaina.',
    'num.sub20.nocross.hint.ones-left': 'Quantas unitads ha {a}?',
    'num.sub20.nocross.hint.then': 'Lura quinta {expr}.',
  },
}
