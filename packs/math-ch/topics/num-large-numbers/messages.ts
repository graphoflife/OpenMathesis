/**
 * Messages of the items of num.large-numbers (theory.md sections 5, 6 and 8;
 * vocabulary: section 9). Place names follow the place-value table scene.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

/** `{arg, select, p0 {…} … other {…}}` over the places 0–9 (the last one is `other`). */
function places(arg: string, names: readonly string[]): string {
  const branches = names.map((name, p) => `${p === names.length - 1 ? 'other' : `p${p}`} {${name}}`)
  return `{${arg}, select, ${branches.join(' ')}}`
}

/** A count of a place unit with its plural: "{k} Hunderter", "1 millier", "3 milliers". */
function counted(
  count: string,
  arg: string,
  names: readonly (readonly [string, string])[],
): string {
  const branches = names.map(
    ([one, many], p) =>
      `${p === names.length - 1 ? 'other' : `p${p}`} {{${count}, plural, one {# ${one}} other {# ${many}}}}`,
  )
  return `{${arg}, select, ${branches.join(' ')}}`
}

// Place names, ones to billions ---------------------------------------------------------

const DE_STELLE = [
  'Einerstelle',
  'Zehnerstelle',
  'Hunderterstelle',
  'Tausenderstelle',
  'Zehntausenderstelle',
  'Hunderttausenderstelle',
  'Millionenstelle',
  'Zehnmillionenstelle',
  'Hundertmillionenstelle',
  'Milliardenstelle',
]
const FR_PLACE = [
  'unités',
  'dizaines',
  'centaines',
  'milliers',
  'dizaines de mille',
  'centaines de mille',
  'millions',
  'dizaines de millions',
  'centaines de millions',
  'milliards',
]
const IT_OF = [
  'delle unità',
  'delle decine',
  'delle centinaia',
  'delle migliaia',
  'delle decine di migliaia',
  'delle centinaia di migliaia',
  'dei milioni',
  'delle decine di milioni',
  'delle centinaia di milioni',
  'dei miliardi',
]
const EN_PLACE = [
  'ones',
  'tens',
  'hundreds',
  'thousands',
  'ten thousands',
  'hundred thousands',
  'millions',
  'ten millions',
  'hundred millions',
  'billions',
]
const RM_OF = [
  'da las unitads',
  'dals dieschers',
  'dals tschientaners',
  'dals millers',
  'dals dieschmillers',
  'dals tschientmillers',
  'dals milliuns',
  'dals dieschmilliuns',
  'dals tschientmilliuns',
  'da las milliardas',
]

/** Counts of tens to hundred thousands (the units of mental calculation and bundles). */
const DE_COUNT: [string, string][] = [
  ['Einer', 'Einer'],
  ['Zehner', 'Zehner'],
  ['Hunderter', 'Hunderter'],
  ['Tausender', 'Tausender'],
  ['Zehntausender', 'Zehntausender'],
  ['Hunderttausender', 'Hunderttausender'],
]
const FR_COUNT: [string, string][] = [
  ['unité', 'unités'],
  ['dizaine', 'dizaines'],
  ['centaine', 'centaines'],
  ['millier', 'milliers'],
  ['dizaine de mille', 'dizaines de mille'],
  ['centaine de mille', 'centaines de mille'],
]
const IT_COUNT: [string, string][] = [
  ['unità', 'unità'],
  ['decina', 'decine'],
  ['centinaio', 'centinaia'],
  ['migliaio', 'migliaia'],
  ['decina di migliaia', 'decine di migliaia'],
  ['centinaio di migliaia', 'centinaia di migliaia'],
]
const EN_COUNT: [string, string][] = [
  ['one', 'ones'],
  ['ten', 'tens'],
  ['hundred', 'hundreds'],
  ['thousand', 'thousands'],
  ['ten thousand', 'ten thousands'],
  ['hundred thousand', 'hundred thousands'],
]
const RM_COUNT: [string, string][] = [
  ['unitad', 'unitads'],
  ['diescher', 'dieschers'],
  ['tschientaner', 'tschientaners'],
  ['miller', 'millers'],
  ['dieschmiller', 'dieschmillers'],
  ['tschientmiller', 'tschientmillers'],
]

/** "voller Tausender" and its kin for the neighbours (places 3–5; select keys p0–p5). */
const DE_FULL = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender']
const EN_FULL = ['one', 'ten', 'hundred', 'thousand', 'ten thousand', 'hundred thousand']
const FR_NEIGH = FR_PLACE.slice(0, 6)
const IT_NEIGH = [
  'unità',
  'decine',
  'centinaia',
  'migliaia',
  'decine di migliaia',
  'centinaia di migliaia',
]
const RM_NEIGH = [
  'unitads',
  'dieschers',
  'tschientaners',
  'millers',
  'dieschmillers',
  'tschientmillers',
]

const de = {
  stelle: (arg: string) => places(arg, DE_STELLE),
  count: (count: string, arg: string) => counted(count, arg, DE_COUNT),
  full: (arg: string) => places(arg, DE_FULL),
}
const fr = {
  place: (arg: string) => places(arg, FR_PLACE),
  count: (count: string, arg: string) => counted(count, arg, FR_COUNT),
  neigh: (arg: string) => places(arg, FR_NEIGH),
}
const it = {
  of: (arg: string) => places(arg, IT_OF),
  count: (count: string, arg: string) => counted(count, arg, IT_COUNT),
  neigh: (arg: string) => places(arg, IT_NEIGH),
}
const en = {
  place: (arg: string) => places(arg, EN_PLACE),
  count: (count: string, arg: string) => counted(count, arg, EN_COUNT),
  full: (arg: string) => places(arg, EN_FULL),
}
const rm = {
  of: (arg: string) => places(arg, RM_OF),
  count: (count: string, arg: string) => counted(count, arg, RM_COUNT),
  neigh: (arg: string) => places(arg, RM_NEIGH),
}

export const messages: Messages = {
  'de-CH': {
    'num.large.group':
      '{unit, select, mrd {{k, plural, one {# Milliarde} other {# Milliarden}}} mio {{k, plural, one {# Million} other {# Millionen}}} th {{k} Tausend} other {{k}}}',
    'num.large.group-digits':
      '{unit, select, mrd {Milliarden} mio {Millionen} th {Tausender} other {Einer}}: {digits}',
    'num.large.pair': '{a} und {b}',
    'num.large.read':
      '{rel, select, lt {{a} ist kleiner als {b}} gt {{a} ist grösser als {b}} other {{a} ist gleich {b}}}',
    'num.large.amount': '{unit, select, mio {{k} Mio.} other {{k} Mrd.}}',
    'num.large.amount.spoken':
      '{unit, select, mio {{k, plural, one {# Million} other {# Millionen}}} other {{k, plural, one {# Milliarde} other {# Milliarden}}}}',
    'num.large.unit-short': '{unit, select, mio {Mio.} other {Mrd.}}',
    'num.large.prompt.table': 'Welche Zahl steht in der Stellenwerttafel?',
    'num.large.prompt.heard': 'Schreibe als Zahl: {heard}',
    'num.large.prompt.digit': 'Welchen Wert hat die Ziffer {d} in {n}?',
    'num.large.step.groups': 'Fülle die Dreiergruppen von links: {list}.',
    'num.large.step.pad': 'Jede Gruppe nach der ersten hat drei Ziffern: Aus {g} wird {gp}.',
    'num.large.step.empty': 'Eine Gruppe, die man nicht hört, bekommt 000.',
    'num.large.step.number': 'Die Zahl ist {n}.',
    'num.large.step.read-table': 'Lies die Tafel in Dreiergruppen: {list}.',
    'num.large.step.digit-place': `Die Ziffer {d} steht an der ${de.stelle('place')}.`,
    'num.large.step.digit-value': `Die Ziffer {d} an der ${de.stelle('place')} ist {value} wert.`,
    'num.large.step.sign': 'Also gilt: {rel}',
    'num.large.hint.groups':
      'Schreibe zuerst die Tausendergruppe, dann die Einergruppe mit drei Ziffern.',
    'num.large.hint.groups-all':
      'Zeichne zuerst alle Gruppen: Milliarden, Millionen, Tausender, Einer. Jede Gruppe nach der ersten hat drei Ziffern.',
    'num.large.hint.first-group': 'Die erste Gruppe ist {g}.',
    'num.large.hint.table': 'Lies die Zahl in Dreiergruppen, von rechts abgeteilt.',
    'num.large.hint.digit':
      'Zähle die Stellen von rechts: Einer, Zehner, Hunderter, Tausender und so weiter.',
    'num.large.feedback.not-padded':
      'Jede Gruppe nach der ersten hat drei Ziffern. Schreibe {g} als {gp}.',
    'num.large.feedback.sign-reversed':
      'Die offene Seite des Zeichens zeigt zur grösseren Zahl. Welche Zahl ist grösser?',

    'num.place1e6.prompt.bundle': `Welche Zahl ist das: ${de.count('a', 'high')} und ${de.count('b', 'low')}?`,
    'num.place1e6.prompt.million-count': `1 Million sind wie viele ${de.full('place')}?`,
    'num.place1e6.prompt.million-value': `Wie viel sind ${de.count('k', 'place')}?`,
    'num.place1e6.step.bundle-part': `${de.count('k', 'place')} sind {v}.`,
    'num.place1e6.step.bundle-sum': 'Zusammen: {eq}',
    'num.place1e6.step.million': `1 Million ist {m}, und ${de.count('one', 'place')} ist {u}.`,
    'num.place1e6.step.million-count': `{eq}, also ist 1 Million gleich ${de.count('k', 'place')}.`,
    'num.place1e6.step.million-value': `${de.count('k', 'place')} sind {eq}, also 1 Million.`,
    'num.place1e6.hint.bundle': 'Rechne beide Teile einzeln aus und zähle sie dann zusammen.',
    'num.place1e6.hint.million': '1 Million = {m}',
    'num.place1e6.hint.million-zeros': 'Wie oft passt {u} in 1 Million? Zähle die Nullen.',
    'num.place1e6.hint.times': 'Rechne {expr}: Zähle die Nullen beider Zahlen zusammen.',
    'num.place1e6.feedback.as-heard':
      '«Tausend» sagt nur, wo die Tausendergruppe endet. Die {b} gehört in die Einergruppe, nicht hinter drei Nullen.',
    'num.place1e6.feedback.reversed':
      'Schreibe in jeder Gruppe zuerst die Zehner, dann die Einer. Lies deine Zahl laut zurück.',

    'num.place1e9.prompt.unit': 'Schreibe mit allen Ziffern: {amount}',
    'num.place1e9.prompt.tounit':
      '{unit, select, mio {Wie viele Millionen sind {n}?} other {Wie viele Milliarden sind {n}?}}',
    'num.place1e9.prompt.compare': 'Setze das richtige Zeichen ein: {pair}',
    'num.place1e9.prompt.compare.spoken':
      'Was gehört zwischen {pair}: kleiner als, grösser als oder gleich?',
    'num.place1e9.step.unit':
      '{unit, select, mio {1 Million ist {u}: zwei Dreiergruppen mit Nullen.} other {1 Milliarde ist {u}: drei Dreiergruppen mit Nullen.}}',
    'num.place1e9.step.times': 'Rechne {amount} als Malrechnung: {eq}',
    'num.place1e9.step.divide': 'Rechne {eq}. Also sind {amount} gleich {n}.',
    'num.place1e9.step.write-out': 'Schreibe {amount} mit allen Ziffern: {v}.',
    'num.place1e9.hint.zeros':
      'Eine Million hat zwei Dreiergruppen mit Nullen, eine Milliarde hat drei.',
    'num.place1e9.hint.times': '{amount} sind {expr}.',
    'num.place1e9.hint.divide': 'Rechne {expr}.',
    'num.place1e9.hint.write-out': 'Schreibe beide Zahlen mit allen Ziffern.',
    'num.place1e9.feedback.empty-dropped':
      'Eine Gruppe, die man nicht hört, bekommt 000. Zeichne zuerst alle Gruppen und fülle dann jede.',
    'num.place1e9.feedback.million-milliarde':
      'Million und Milliarde klingen ähnlich. 1 Million = {mio}, 1 Milliarde = {mrd}: Die Milliarde hat eine Dreiergruppe Nullen mehr.',
    'num.place1e9.feedback.point':
      'Achte auf den Dezimalpunkt: {size, select, small {{amount} ist weniger als {one}} other {{amount} sind {whole} und noch ein Teil davon}}, {wrong} ist viel mehr.',

    'num.order1e6.prompt.neighbour': `{dir, select, next {Welcher volle ${de.full('place')} kommt direkt nach {n}?} other {Welcher volle ${de.full('place')} kommt direkt vor {n}?}}`,
    'num.order1e6.prompt.line': 'Welche Zahl gehört zum Fragezeichen?',
    'num.order1e6.prompt.compare': 'Setze das richtige Zeichen ein: {pair}',
    'num.order1e6.prompt.compare.spoken':
      'Was gehört zwischen {pair}: kleiner als, grösser als oder gleich?',
    'num.order1e6.prompt.extreme':
      '{want, select, largest {Welche Zahl ist am grössten?} other {Welche Zahl ist am kleinsten?}}',
    'num.order1e6.step.up': `Ab der ${de.stelle('place')} werden die Neunen zu Nullen, und die ${de.stelle('top')} wird um 1 grösser.`,
    'num.order1e6.step.down': `Ab der ${de.stelle('place')} werden die Nullen zu Neunen, und die ${de.stelle('top')} wird um 1 kleiner.`,
    'num.order1e6.step.result': 'Also {eq}.',
    'num.order1e6.step.between': '{n} liegt zwischen {prev} und {next}.',
    'num.order1e6.step.neighbour': `{dir, select, next {Der nächste volle ${de.full('place')} nach {n} ist {v}.} other {Der volle ${de.full('place')} direkt vor {n} ist {v}.}}`,
    'num.order1e6.step.tick': 'Von {min} bis {max} sind es 10 Abschnitte. Ein Abschnitt ist {eq}.',
    'num.order1e6.step.count': 'Der Punkt liegt {k} Abschnitte nach {min}: {eq}',
    'num.order1e6.step.length':
      '{a} hat {la} Ziffern, {b} hat {lb} Ziffern. Die Zahl mit mehr Ziffern ist grösser.',
    'num.order1e6.step.same-length': `Beide Zahlen haben {l} Ziffern. Von links unterscheiden sie sich zuerst an der ${de.stelle('place')}: {da} und {db}.`,
    'num.order1e6.step.extreme-rule':
      'Zähle zuerst die Ziffern. Bei gleich vielen Ziffern vergleichst du von links.',
    'num.order1e6.step.extreme-order': 'Der Grösse nach: {chain}',
    'num.order1e6.step.extreme':
      '{want, select, largest {Die grösste Zahl ist {x}.} other {Die kleinste Zahl ist {x}.}}',
    'num.order1e6.hint.step': `Was passiert an der ${de.stelle('place')}?`,
    'num.order1e6.hint.nines':
      'Aus 9 + 1 wird 10: Die 9 wird zu 0, und die Stelle links daneben wird um 1 grösser.',
    'num.order1e6.hint.zeros':
      'Von 0 kannst du nichts wegnehmen: Hole 1 von der Stelle links daneben. Die 0 wird zu 9.',
    'num.order1e6.hint.neighbour': `Bei einem vollen ${de.full('place')} sind alle Stellen rechts von der ${de.stelle('place')} null.`,
    'num.order1e6.hint.neighbour-digit': `An der ${de.stelle('place')} steht {d}.`,
    'num.order1e6.hint.line': 'Wie viele Abschnitte hat der Strahl von {min} bis {max}?',
    'num.order1e6.hint.tick': 'Ein Abschnitt ist {tick}.',
    'num.order1e6.hint.count-digits': 'Zähle zuerst die Ziffern.',
    'num.order1e6.hint.from-left':
      'Haben zwei Zahlen gleich viele Ziffern, vergleiche von links, Ziffer für Ziffer.',
    'num.order1e6.feedback.carry': `Schau auch auf die ${de.stelle('top')}: Sie ändert sich mit.`,
    'num.order1e6.feedback.neighbour': `{dir, select, next {Gesucht ist der volle ${de.full('place')} direkt nach {n}: Nur die ${de.stelle('place')} wird um 1 grösser, alles rechts davon wird 0.} other {Gesucht ist der volle ${de.full('place')} direkt vor {n}: Die ${de.stelle('place')} bleibt, alles rechts davon wird 0.}}`,
    'num.order1e6.feedback.tick':
      'Von {min} bis {max} sind es 10 Abschnitte. Ein Abschnitt ist also {tick}, nicht {wrong}.',
    'num.order1e6.feedback.first-digit':
      'Zähle zuerst die Ziffern: Die Zahl mit mehr Ziffern ist grösser, auch wenn sie mit einer kleineren Ziffer beginnt.',

    'num.addsub.large.read-missing':
      '{op, select, plus {{a} plus wie viel gibt {c}?} other {{a} minus wie viel gibt {c}?}}',
    'num.addsub.large.prompt.missing': 'Welche Zahl gehört in die Lücke? {task}',
    'num.addsub.large.story':
      '{story, select, km {Der Kilometerzähler eines Autos zeigt {b} km. Bei {a} km ist der nächste Service fällig. Wie viele Kilometer fehlen noch?} visitors {Ein Museum hatte im Frühling {a} Besucherinnen und Besucher, im Sommer {b}. Wie viele waren es zusammen?} other {Eine Gemeinde baut einen Spielplatz für {a} Franken. {b} Franken sind schon gesammelt. Wie viele Franken fehlen noch?}}',
    'num.addsub.large.step.reverse': 'Die Zahl in der Lücke findest du mit {expr}.',
    'num.addsub.large.step.unit': `Rechne in ${de.full('place')}n: {x} sind ${de.count('xs', 'place')}, {y} sind ${de.count('ys', 'place')}.`,
    'num.addsub.large.step.small': 'Rechne wie mit kleinen Zahlen: {eq}',
    'num.addsub.large.step.back': `${de.count('rs', 'place')} sind {r}.`,
    'num.addsub.large.step.result': 'Also {eq}.',
    'num.addsub.large.step.story':
      '{eq}. {story, select, km {Bis zum Service fehlen noch {r} km.} visitors {Zusammen waren es {r} Besucherinnen und Besucher.} other {Es fehlen noch {r} Franken.}}',
    'num.addsub.large.hint.reverse': 'Rechne rückwärts: {expr}.',
    'num.addsub.large.hint.unit': `Denke in ${de.full('place')}n: {x} sind ${de.count('xs', 'place')}.`,
    'num.addsub.large.hint.small': `Rechne {expr} und nenne dann die Einheit wieder: ${de.full('place')}.`,
    'num.addsub.large.feedback.misaligned': `Nenne die Einheit mit: {a} sind ${de.count('as', 'place')}, {b} sind ${de.count('bs', 'place')}.`,
    'num.addsub.large.feedback.smaller-from-larger':
      'Es wird {b} weggenommen, also bleibt weniger als {less}. Rechne schrittweise: {steps}.',
    'num.addsub.large.feedback.complement':
      'Probe: {check}. Das ist mehr als {c}. Ergänze jede Ziffer nur bis 9, nur die letzte Ziffer vor den Nullen bis 10.',
  },
  'fr-CH': {
    'num.large.group':
      '{unit, select, mrd {{k, plural, one {# milliard} other {# milliards}}} mio {{k, plural, one {# million} other {# millions}}} th {{k} mille} other {{k}}}',
    'num.large.group-digits': `{unit, select, mrd {milliards} mio {millions} th {milliers} other {unités}}${NBSP}: {digits}`,
    'num.large.pair': '{a} et {b}',
    'num.large.read':
      '{rel, select, lt {{a} est plus petit que {b}} gt {{a} est plus grand que {b}} other {{a} est égal à {b}}}',
    'num.large.amount':
      '{unit, select, mio {{k, plural, one {# million} other {# millions}}} other {{k, plural, one {# milliard} other {# milliards}}}}',
    'num.large.amount.spoken':
      '{unit, select, mio {{k, plural, one {# million} other {# millions}}} other {{k, plural, one {# milliard} other {# milliards}}}}',
    'num.large.unit-short': '{unit, select, mio {millions} other {milliards}}',
    'num.large.prompt.table': `Quel nombre est écrit dans le tableau de numération${NNBSP}?`,
    'num.large.prompt.heard': `Écris en chiffres${NBSP}: {heard}`,
    'num.large.prompt.digit': `Que vaut le chiffre {d} dans {n}${NNBSP}?`,
    'num.large.step.groups': `Remplis les tranches de trois chiffres depuis la gauche${NBSP}: {list}.`,
    'num.large.step.pad': `Chaque tranche après la première a trois chiffres${NBSP}: {g} devient {gp}.`,
    'num.large.step.empty': 'Une tranche que l’on n’entend pas s’écrit 000.',
    'num.large.step.number': 'Le nombre est {n}.',
    'num.large.step.read-table': `Lis le tableau par tranches de trois chiffres${NBSP}: {list}.`,
    'num.large.step.digit-place': `Le chiffre {d} est le chiffre des ${fr.place('place')}.`,
    'num.large.step.digit-value': `Le chiffre {d} des ${fr.place('place')} vaut {value}.`,
    'num.large.step.sign': 'Donc {rel}.',
    'num.large.hint.groups':
      'Écris d’abord la tranche des milliers, puis la tranche des unités avec trois chiffres.',
    'num.large.hint.groups-all': `Dessine d’abord toutes les tranches${NBSP}: milliards, millions, milliers, unités. Chaque tranche après la première a trois chiffres.`,
    'num.large.hint.first-group': 'La première tranche est {g}.',
    'num.large.hint.table':
      'Lis le nombre par tranches de trois chiffres, en partant de la droite.',
    'num.large.hint.digit': `Compte les positions depuis la droite${NBSP}: unités, dizaines, centaines, milliers, et ainsi de suite.`,
    'num.large.feedback.not-padded':
      'Chaque tranche après la première a trois chiffres. Écris {g} sous la forme {gp}.',
    'num.large.feedback.sign-reversed': `L’ouverture du signe est tournée vers le plus grand nombre. Quel nombre est le plus grand${NNBSP}?`,

    'num.place1e6.prompt.bundle': `Quel nombre est-ce${NNBSP}: ${fr.count('a', 'high')} et ${fr.count('b', 'low')}${NNBSP}?`,
    'num.place1e6.prompt.million-count': `Combien de ${fr.place('place')} y a-t-il dans 1 million${NNBSP}?`,
    'num.place1e6.prompt.million-value': `Combien font ${fr.count('k', 'place')}${NNBSP}?`,
    'num.place1e6.step.bundle-part': `${fr.count('k', 'place')}, cela fait {v}.`,
    'num.place1e6.step.bundle-sum': `Ensemble${NBSP}: {eq}`,
    'num.place1e6.step.million': `1 million, c’est {m}, et ${fr.count('one', 'place')}, c’est {u}.`,
    'num.place1e6.step.million-count': `{eq}, donc 1 million, c’est ${fr.count('k', 'place')}.`,
    'num.place1e6.step.million-value': `${fr.count('k', 'place')}, cela fait {eq}, donc 1 million.`,
    'num.place1e6.hint.bundle': 'Calcule chaque partie, puis additionne-les.',
    'num.place1e6.hint.million': '1 million = {m}',
    'num.place1e6.hint.million-zeros': `Combien de fois {u} va-t-il dans 1 million${NNBSP}? Compte les zéros.`,
    'num.place1e6.hint.times': `Calcule {expr}${NBSP}: additionne les zéros des deux nombres.`,
    'num.place1e6.feedback.as-heard': `«${NNBSP}Mille${NNBSP}» indique seulement où finit la tranche des milliers. Le {b} va dans la tranche des unités, pas après trois zéros.`,
    'num.place1e6.feedback.reversed':
      'Dans chaque tranche, écris les chiffres dans l’ordre où on les lit. Relis ton nombre à voix haute.',

    'num.place1e9.prompt.unit': `Écris avec tous les chiffres${NBSP}: {amount}`,
    'num.place1e9.prompt.tounit': `{unit, select, mio {Combien de millions font {n}${NNBSP}?} other {Combien de milliards font {n}${NNBSP}?}}`,
    'num.place1e9.prompt.compare': `Mets le bon signe${NBSP}: {pair}`,
    'num.place1e9.prompt.compare.spoken': `Que faut-il mettre entre {pair}${NBSP}: plus petit que, plus grand que ou égal${NNBSP}?`,
    'num.place1e9.step.unit': `{unit, select, mio {1 million, c’est {u}${NBSP}: deux tranches de zéros.} other {1 milliard, c’est {u}${NBSP}: trois tranches de zéros.}}`,
    'num.place1e9.step.times': `Calcule {amount} avec une multiplication${NBSP}: {eq}`,
    'num.place1e9.step.divide': 'Calcule {eq}. Donc {n}, c’est {amount}.',
    'num.place1e9.step.write-out': `Écris {amount} avec tous les chiffres${NBSP}: {v}.`,
    'num.place1e9.hint.zeros': 'Un million a deux tranches de zéros, un milliard en a trois.',
    'num.place1e9.hint.times': '{amount}, c’est {expr}.',
    'num.place1e9.hint.divide': 'Calcule {expr}.',
    'num.place1e9.hint.write-out': 'Écris les deux nombres avec tous leurs chiffres.',
    'num.place1e9.feedback.empty-dropped':
      'Une tranche que l’on n’entend pas s’écrit 000. Dessine d’abord toutes les tranches, puis remplis-les.',
    'num.place1e9.feedback.million-milliarde': `Million et milliard se ressemblent. 1 million = {mio}, 1 milliard = {mrd}${NBSP}: le milliard a une tranche de zéros de plus.`,
    'num.place1e9.feedback.point':
      '{size, select, small {{amount}, c’est moins que {one}, pas {wrong}.} other {{amount}, c’est {whole} et encore une partie, pas {wrong}.}} Fais attention à la virgule.',

    'num.order1e6.prompt.neighbour': `{dir, select, next {Quel nombre rond en ${fr.neigh('place')} vient juste après {n}${NNBSP}?} other {Quel nombre rond en ${fr.neigh('place')} vient juste avant {n}${NNBSP}?}}`,
    'num.order1e6.prompt.line': `Quel nombre se trouve au point d’interrogation${NNBSP}?`,
    'num.order1e6.prompt.compare': `Mets le bon signe${NBSP}: {pair}`,
    'num.order1e6.prompt.compare.spoken': `Que faut-il mettre entre {pair}${NBSP}: plus petit que, plus grand que ou égal${NNBSP}?`,
    'num.order1e6.prompt.extreme': `{want, select, largest {Quel est le plus grand nombre${NNBSP}?} other {Quel est le plus petit nombre${NNBSP}?}}`,
    'num.order1e6.step.up': `À partir du chiffre des ${fr.place('place')}, les 9 deviennent des 0, et le chiffre des ${fr.place('top')} augmente de 1.`,
    'num.order1e6.step.down': `À partir du chiffre des ${fr.place('place')}, les 0 deviennent des 9, et le chiffre des ${fr.place('top')} diminue de 1.`,
    'num.order1e6.step.result': 'Donc {eq}.',
    'num.order1e6.step.between': '{n} se trouve entre {prev} et {next}.',
    'num.order1e6.step.neighbour': `{dir, select, next {Le nombre rond en ${fr.neigh('place')} juste après {n} est {v}.} other {Le nombre rond en ${fr.neigh('place')} juste avant {n} est {v}.}}`,
    'num.order1e6.step.tick': 'De {min} à {max}, il y a 10 intervalles. Un intervalle vaut {eq}.',
    'num.order1e6.step.count': `Le point est {k} intervalles après {min}${NBSP}: {eq}`,
    'num.order1e6.step.length':
      '{a} a {la} chiffres, {b} a {lb} chiffres. Le nombre qui a le plus de chiffres est le plus grand.',
    'num.order1e6.step.same-length': `Les deux nombres ont {l} chiffres. Depuis la gauche, ils diffèrent d’abord au chiffre des ${fr.place('place')}${NBSP}: {da} et {db}.`,
    'num.order1e6.step.extreme-rule':
      'Compte d’abord les chiffres. S’il y en a autant, compare depuis la gauche.',
    'num.order1e6.step.extreme-order': `Du plus petit au plus grand${NBSP}: {chain}`,
    'num.order1e6.step.extreme':
      '{want, select, largest {Le plus grand nombre est {x}.} other {Le plus petit nombre est {x}.}}',
    'num.order1e6.hint.step': `Que se passe-t-il au chiffre des ${fr.place('place')}${NNBSP}?`,
    'num.order1e6.hint.nines': `9 + 1 font 10${NBSP}: le 9 devient 0, et le chiffre à gauche augmente de 1.`,
    'num.order1e6.hint.zeros': `On ne peut rien enlever à 0${NBSP}: emprunte 1 au chiffre de gauche. Le 0 devient 9.`,
    'num.order1e6.hint.neighbour': `Dans un nombre rond en ${fr.neigh('place')}, tous les chiffres à droite des ${fr.place('place')} sont des 0.`,
    'num.order1e6.hint.neighbour-digit': `Le chiffre des ${fr.place('place')} est {d}.`,
    'num.order1e6.hint.line': `Combien d’intervalles y a-t-il de {min} à {max}${NNBSP}?`,
    'num.order1e6.hint.tick': 'Un intervalle vaut {tick}.',
    'num.order1e6.hint.count-digits': 'Compte d’abord les chiffres.',
    'num.order1e6.hint.from-left':
      'Si deux nombres ont autant de chiffres, compare-les depuis la gauche, chiffre par chiffre.',
    'num.order1e6.feedback.carry': `Regarde aussi le chiffre des ${fr.place('top')}${NBSP}: il change lui aussi.`,
    'num.order1e6.feedback.neighbour': `{dir, select, next {On cherche le nombre rond en ${fr.neigh('place')} juste après {n}${NBSP}: seul le chiffre des ${fr.place('place')} augmente de 1, tout ce qui est à sa droite devient 0.} other {On cherche le nombre rond en ${fr.neigh('place')} juste avant {n}${NBSP}: le chiffre des ${fr.place('place')} reste, tout ce qui est à sa droite devient 0.}}`,
    'num.order1e6.feedback.tick':
      'De {min} à {max}, il y a 10 intervalles. Un intervalle vaut donc {tick}, pas {wrong}.',
    'num.order1e6.feedback.first-digit': `Compte d’abord les chiffres${NBSP}: le nombre qui a le plus de chiffres est le plus grand, même s’il commence par un chiffre plus petit.`,

    'num.addsub.large.read-missing': `{op, select, plus {{a} plus combien égale {c}${NNBSP}?} other {{a} moins combien égale {c}${NNBSP}?}}`,
    'num.addsub.large.prompt.missing': `Quel nombre manque${NNBSP}? {task}`,
    'num.addsub.large.story': `{story, select, km {Le compteur d’une voiture indique {b} km. Le prochain service est prévu à {a} km. Combien de kilomètres manque-t-il encore${NNBSP}?} visitors {Un musée a reçu {a} visiteurs au printemps et {b} en été. Combien de visiteurs en tout${NNBSP}?} other {Une commune construit une place de jeux pour {a} francs. {b} francs sont déjà réunis. Combien de francs manque-t-il encore${NNBSP}?}}`,
    'num.addsub.large.step.reverse': 'Tu trouves le nombre qui manque avec {expr}.',
    'num.addsub.large.step.unit': `Calcule en ${fr.neigh('place')}${NBSP}: {x}, c’est ${fr.count('xs', 'place')}, {y}, c’est ${fr.count('ys', 'place')}.`,
    'num.addsub.large.step.small': `Calcule comme avec de petits nombres${NBSP}: {eq}`,
    'num.addsub.large.step.back': `${fr.count('rs', 'place')}, cela fait {r}.`,
    'num.addsub.large.step.result': 'Donc {eq}.',
    'num.addsub.large.step.story':
      '{eq}. {story, select, km {Il manque encore {r} km jusqu’au service.} visitors {Il y a eu {r} visiteurs en tout.} other {Il manque encore {r} francs.}}',
    'num.addsub.large.hint.reverse': `Calcule à l’envers${NBSP}: {expr}.`,
    'num.addsub.large.hint.unit': `Pense en ${fr.neigh('place')}${NBSP}: {x}, c’est ${fr.count('xs', 'place')}.`,
    'num.addsub.large.hint.small': `Calcule {expr}, puis remets l’unité${NBSP}: les ${fr.neigh('place')}.`,
    'num.addsub.large.feedback.misaligned': `Dis l’unité${NBSP}: {a}, c’est ${fr.count('as', 'place')}, {b}, c’est ${fr.count('bs', 'place')}.`,
    'num.addsub.large.feedback.smaller-from-larger': `On enlève {b}, donc il reste moins que {less}. Calcule par étapes${NBSP}: {steps}.`,
    'num.addsub.large.feedback.complement': `Vérifie${NBSP}: {check}. C’est plus que {c}. Complète chaque chiffre seulement jusqu’à 9, seul le dernier chiffre avant les zéros va jusqu’à 10.`,
  },
  'it-CH': {
    'num.large.group':
      '{unit, select, mrd {{k, plural, one {# miliardo} other {# miliardi}}} mio {{k, plural, one {# milione} other {# milioni}}} th {{k, plural, one {mille} other {# mila}}} other {{k}}}',
    'num.large.group-digits':
      '{unit, select, mrd {miliardi} mio {milioni} th {migliaia} other {unità}}: {digits}',
    'num.large.pair': '{a} e {b}',
    'num.large.read':
      '{rel, select, lt {{a} è minore di {b}} gt {{a} è maggiore di {b}} other {{a} è uguale a {b}}}',
    'num.large.amount':
      '{unit, select, mio {{k, plural, one {# milione} other {# milioni}}} other {{k, plural, one {# miliardo} other {# miliardi}}}}',
    'num.large.amount.spoken':
      '{unit, select, mio {{k, plural, one {# milione} other {# milioni}}} other {{k, plural, one {# miliardo} other {# miliardi}}}}',
    'num.large.unit-short': '{unit, select, mio {milioni} other {miliardi}}',
    'num.large.prompt.table': 'Quale numero c’è nella tabella dei valori posizionali?',
    'num.large.prompt.heard': 'Scrivi in cifre: {heard}',
    'num.large.prompt.digit': 'Quanto vale la cifra {d} in {n}?',
    'num.large.step.groups': 'Riempi i gruppi di tre cifre da sinistra: {list}.',
    'num.large.step.pad': 'Ogni gruppo dopo il primo ha tre cifre: {g} diventa {gp}.',
    'num.large.step.empty': 'Un gruppo che non si sente si scrive 000.',
    'num.large.step.number': 'Il numero è {n}.',
    'num.large.step.read-table': 'Leggi la tabella a gruppi di tre cifre: {list}.',
    'num.large.step.digit-place': `La cifra {d} è la cifra ${it.of('place')}.`,
    'num.large.step.digit-value': `La cifra {d} ${it.of('place')} vale {value}.`,
    'num.large.step.sign': 'Quindi {rel}.',
    'num.large.hint.groups':
      'Scrivi prima il gruppo delle migliaia, poi il gruppo delle unità con tre cifre.',
    'num.large.hint.groups-all':
      'Disegna prima tutti i gruppi: miliardi, milioni, migliaia, unità. Ogni gruppo dopo il primo ha tre cifre.',
    'num.large.hint.first-group': 'Il primo gruppo è {g}.',
    'num.large.hint.table': 'Leggi il numero a gruppi di tre cifre, partendo da destra.',
    'num.large.hint.digit':
      'Conta le posizioni da destra: unità, decine, centinaia, migliaia e così via.',
    'num.large.feedback.not-padded':
      'Ogni gruppo dopo il primo ha tre cifre. Scrivi {g} come {gp}.',
    'num.large.feedback.sign-reversed':
      'La parte aperta del segno è rivolta verso il numero più grande. Quale numero è più grande?',

    'num.place1e6.prompt.bundle': `Che numero è: ${it.count('a', 'high')} e ${it.count('b', 'low')}?`,
    'num.place1e6.prompt.million-count': `Quante ${it.neigh('place')} ci sono in 1 milione?`,
    'num.place1e6.prompt.million-value': `Quanto fanno ${it.count('k', 'place')}?`,
    'num.place1e6.step.bundle-part': `${it.count('k', 'place')} fanno {v}.`,
    'num.place1e6.step.bundle-sum': 'Insieme: {eq}',
    'num.place1e6.step.million': `1 milione è {m}, e ${it.count('one', 'place')} è {u}.`,
    'num.place1e6.step.million-count': `{eq}, quindi 1 milione è uguale a ${it.count('k', 'place')}.`,
    'num.place1e6.step.million-value': `${it.count('k', 'place')} fanno {eq}, cioè 1 milione.`,
    'num.place1e6.hint.bundle': 'Calcola le due parti e poi sommale.',
    'num.place1e6.hint.million': '1 milione = {m}',
    'num.place1e6.hint.million-zeros': 'Quante volte sta {u} in 1 milione? Conta gli zeri.',
    'num.place1e6.hint.times': 'Calcola {expr}: somma gli zeri dei due numeri.',
    'num.place1e6.feedback.as-heard':
      '«Mila» dice solo dove finisce il gruppo delle migliaia. {b} va nel gruppo delle unità, non dopo tre zeri.',
    'num.place1e6.feedback.reversed':
      'In ogni gruppo scrivi prima le decine e poi le unità. Rileggi il tuo numero ad alta voce.',

    'num.place1e9.prompt.unit': 'Scrivi con tutte le cifre: {amount}',
    'num.place1e9.prompt.tounit':
      '{unit, select, mio {Quanti milioni sono {n}?} other {Quanti miliardi sono {n}?}}',
    'num.place1e9.prompt.compare': 'Metti il segno giusto: {pair}',
    'num.place1e9.prompt.compare.spoken':
      'Che cosa va tra {pair}: minore di, maggiore di o uguale?',
    'num.place1e9.step.unit':
      '{unit, select, mio {1 milione è {u}: due gruppi di zeri.} other {1 miliardo è {u}: tre gruppi di zeri.}}',
    'num.place1e9.step.times': 'Calcola {amount} con una moltiplicazione: {eq}',
    'num.place1e9.step.divide': 'Calcola {eq}. Quindi {n} sono {amount}.',
    'num.place1e9.step.write-out': 'Scrivi {amount} con tutte le cifre: {v}.',
    'num.place1e9.hint.zeros': 'Un milione ha due gruppi di zeri, un miliardo ne ha tre.',
    'num.place1e9.hint.times': '{amount} sono {expr}.',
    'num.place1e9.hint.divide': 'Calcola {expr}.',
    'num.place1e9.hint.write-out': 'Scrivi tutti e due i numeri con tutte le cifre.',
    'num.place1e9.feedback.empty-dropped':
      'Un gruppo che non si sente si scrive 000. Disegna prima tutti i gruppi e poi riempili.',
    'num.place1e9.feedback.million-milliarde':
      'Milione e miliardo si somigliano. 1 milione = {mio}, 1 miliardo = {mrd}: il miliardo ha un gruppo di zeri in più.',
    'num.place1e9.feedback.point':
      '{size, select, small {{amount} sono meno di {one}, non {wrong}.} other {{amount} sono {whole} e ancora una parte, non {wrong}.}} Fai attenzione alla virgola.',

    'num.order1e6.prompt.neighbour': `{dir, select, next {Qual è il numero tondo alle ${it.neigh('place')} subito dopo {n}?} other {Qual è il numero tondo alle ${it.neigh('place')} subito prima di {n}?}}`,
    'num.order1e6.prompt.line': 'Quale numero va al punto interrogativo?',
    'num.order1e6.prompt.compare': 'Metti il segno giusto: {pair}',
    'num.order1e6.prompt.compare.spoken':
      'Che cosa va tra {pair}: minore di, maggiore di o uguale?',
    'num.order1e6.prompt.extreme':
      '{want, select, largest {Qual è il numero più grande?} other {Qual è il numero più piccolo?}}',
    'num.order1e6.step.up': `Dalla cifra ${it.of('place')} in poi i 9 diventano 0, e la cifra ${it.of('top')} aumenta di 1.`,
    'num.order1e6.step.down': `Dalla cifra ${it.of('place')} in poi gli 0 diventano 9, e la cifra ${it.of('top')} diminuisce di 1.`,
    'num.order1e6.step.result': 'Quindi {eq}.',
    'num.order1e6.step.between': '{n} è tra {prev} e {next}.',
    'num.order1e6.step.neighbour': `{dir, select, next {Il numero tondo alle ${it.neigh('place')} subito dopo {n} è {v}.} other {Il numero tondo alle ${it.neigh('place')} subito prima di {n} è {v}.}}`,
    'num.order1e6.step.tick': 'Da {min} a {max} ci sono 10 intervalli. Un intervallo vale {eq}.',
    'num.order1e6.step.count': 'Il punto è {k} intervalli dopo {min}: {eq}',
    'num.order1e6.step.length':
      '{a} ha {la} cifre, {b} ha {lb} cifre. Il numero con più cifre è il più grande.',
    'num.order1e6.step.same-length': `I due numeri hanno {l} cifre. Da sinistra si distinguono prima nella cifra ${it.of('place')}: {da} e {db}.`,
    'num.order1e6.step.extreme-rule':
      'Conta prima le cifre. Se sono tante quante, confronta da sinistra.',
    'num.order1e6.step.extreme-order': 'Dal più piccolo al più grande: {chain}',
    'num.order1e6.step.extreme':
      '{want, select, largest {Il numero più grande è {x}.} other {Il numero più piccolo è {x}.}}',
    'num.order1e6.hint.step': `Che cosa succede alla cifra ${it.of('place')}?`,
    'num.order1e6.hint.nines': '9 + 1 fa 10: il 9 diventa 0 e la cifra a sinistra aumenta di 1.',
    'num.order1e6.hint.zeros':
      'Da 0 non puoi togliere niente: prendi 1 dalla cifra a sinistra. Lo 0 diventa 9.',
    'num.order1e6.hint.neighbour': `In un numero tondo alle ${it.neigh('place')}, tutte le cifre a destra della cifra ${it.of('place')} sono 0.`,
    'num.order1e6.hint.neighbour-digit': `La cifra ${it.of('place')} è {d}.`,
    'num.order1e6.hint.line': 'Quanti intervalli ci sono da {min} a {max}?',
    'num.order1e6.hint.tick': 'Un intervallo vale {tick}.',
    'num.order1e6.hint.count-digits': 'Conta prima le cifre.',
    'num.order1e6.hint.from-left':
      'Se due numeri hanno tante cifre quante, confrontali da sinistra, cifra per cifra.',
    'num.order1e6.feedback.carry': `Guarda anche la cifra ${it.of('top')}: cambia anche lei.`,
    'num.order1e6.feedback.neighbour': `{dir, select, next {Si cerca il numero tondo alle ${it.neigh('place')} subito dopo {n}: solo la cifra ${it.of('place')} aumenta di 1, tutto ciò che sta a destra diventa 0.} other {Si cerca il numero tondo alle ${it.neigh('place')} subito prima di {n}: la cifra ${it.of('place')} resta, tutto ciò che sta a destra diventa 0.}}`,
    'num.order1e6.feedback.tick':
      'Da {min} a {max} ci sono 10 intervalli. Un intervallo vale quindi {tick}, non {wrong}.',
    'num.order1e6.feedback.first-digit':
      'Conta prima le cifre: il numero con più cifre è il più grande, anche se comincia con una cifra più piccola.',

    'num.addsub.large.read-missing':
      '{op, select, plus {{a} più quanto fa {c}?} other {{a} meno quanto fa {c}?}}',
    'num.addsub.large.prompt.missing': 'Quale numero manca? {task}',
    'num.addsub.large.story':
      '{story, select, km {Il contachilometri di un’auto segna {b} km. Il prossimo servizio è previsto a {a} km. Quanti chilometri mancano ancora?} visitors {Un museo ha avuto {a} visitatori in primavera e {b} in estate. Quanti visitatori in tutto?} other {Un comune costruisce un parco giochi per {a} franchi. {b} franchi sono già stati raccolti. Quanti franchi mancano ancora?}}',
    'num.addsub.large.step.reverse': 'Il numero mancante lo trovi con {expr}.',
    'num.addsub.large.step.unit': `Calcola in ${it.neigh('place')}: {x} sono ${it.count('xs', 'place')}, {y} sono ${it.count('ys', 'place')}.`,
    'num.addsub.large.step.small': 'Calcola come con numeri piccoli: {eq}',
    'num.addsub.large.step.back': `${it.count('rs', 'place')} fanno {r}.`,
    'num.addsub.large.step.result': 'Quindi {eq}.',
    'num.addsub.large.step.story':
      '{eq}. {story, select, km {Fino al servizio mancano ancora {r} km.} visitors {In tutto ci sono stati {r} visitatori.} other {Mancano ancora {r} franchi.}}',
    'num.addsub.large.hint.reverse': 'Calcola all’indietro: {expr}.',
    'num.addsub.large.hint.unit': `Pensa in ${it.neigh('place')}: {x} sono ${it.count('xs', 'place')}.`,
    'num.addsub.large.hint.small': `Calcola {expr} e poi rimetti l’unità: le ${it.neigh('place')}.`,
    'num.addsub.large.feedback.misaligned': `Di’ anche l’unità: {a} sono ${it.count('as', 'place')}, {b} sono ${it.count('bs', 'place')}.`,
    'num.addsub.large.feedback.smaller-from-larger':
      'Si toglie {b}, quindi resta meno di {less}. Calcola a passi: {steps}.',
    'num.addsub.large.feedback.complement':
      'Prova: {check}. È più di {c}. Completa ogni cifra solo fino a 9, solo l’ultima cifra prima degli zeri fino a 10.',
  },
  en: {
    'num.large.group':
      '{unit, select, mrd {{k} billion} mio {{k} million} th {{k} thousand} other {{k}}}',
    'num.large.group-digits':
      '{unit, select, mrd {billions} mio {millions} th {thousands} other {ones}}: {digits}',
    'num.large.pair': '{a} and {b}',
    'num.large.read':
      '{rel, select, lt {{a} is less than {b}} gt {{a} is greater than {b}} other {{a} is equal to {b}}}',
    'num.large.amount': '{unit, select, mio {{k} million} other {{k} billion}}',
    'num.large.amount.spoken': '{unit, select, mio {{k} million} other {{k} billion}}',
    'num.large.unit-short': '{unit, select, mio {million} other {billion}}',
    'num.large.prompt.table': 'Which number is in the place-value table?',
    'num.large.prompt.heard': 'Write as a number: {heard}',
    'num.large.prompt.digit': 'What is the value of the digit {d} in {n}?',
    'num.large.step.groups': 'Fill the groups of three from the left: {list}.',
    'num.large.step.pad': 'Every group after the first has three digits: {g} becomes {gp}.',
    'num.large.step.empty': 'A group you do not hear is written 000.',
    'num.large.step.number': 'The number is {n}.',
    'num.large.step.read-table': 'Read the table in groups of three: {list}.',
    'num.large.step.digit-place': `The digit {d} is in the ${en.place('place')} place.`,
    'num.large.step.digit-value': `The digit {d} in the ${en.place('place')} place is worth {value}.`,
    'num.large.step.sign': 'So {rel}.',
    'num.large.hint.groups':
      'First write the thousands group, then the ones group with three digits.',
    'num.large.hint.groups-all':
      'First draw all the groups: billions, millions, thousands, ones. Every group after the first has three digits.',
    'num.large.hint.first-group': 'The first group is {g}.',
    'num.large.hint.table': 'Read the number in groups of three, marked off from the right.',
    'num.large.hint.digit':
      'Count the places from the right: ones, tens, hundreds, thousands and so on.',
    'num.large.feedback.not-padded':
      'Every group after the first has three digits. Write {g} as {gp}.',
    'num.large.feedback.sign-reversed':
      'The open side of the sign faces the larger number. Which number is larger?',

    'num.place1e6.prompt.bundle': `Which number is ${en.count('a', 'high')} and ${en.count('b', 'low')}?`,
    'num.place1e6.prompt.million-count': `How many ${en.place('place')} make 1 million?`,
    'num.place1e6.prompt.million-value': `How much are ${en.count('k', 'place')}?`,
    'num.place1e6.step.bundle-part': `${en.count('k', 'place')} are {v}.`,
    'num.place1e6.step.bundle-sum': 'Together: {eq}',
    'num.place1e6.step.million': `1 million is {m}, and ${en.count('one', 'place')} is {u}.`,
    'num.place1e6.step.million-count': `{eq}, so 1 million is ${en.count('k', 'place')}.`,
    'num.place1e6.step.million-value': `${en.count('k', 'place')} are {eq}, which is 1 million.`,
    'num.place1e6.hint.bundle': 'Work out each part on its own, then add them.',
    'num.place1e6.hint.million': '1 million = {m}',
    'num.place1e6.hint.million-zeros':
      'How many times does {u} go into 1 million? Count the zeros.',
    'num.place1e6.hint.times': 'Work out {expr}: add up the zeros of both numbers.',
    'num.place1e6.feedback.as-heard':
      '“Thousand” only tells you where the thousands group ends. The {b} goes into the ones group, not after three zeros.',
    'num.place1e6.feedback.reversed':
      'In each group write the digits in the order you say them. Read your number back aloud.',

    'num.place1e9.prompt.unit': 'Write with all its digits: {amount}',
    'num.place1e9.prompt.tounit':
      '{unit, select, mio {How many millions are {n}?} other {How many billions are {n}?}}',
    'num.place1e9.prompt.compare': 'Put in the right sign: {pair}',
    'num.place1e9.prompt.compare.spoken':
      'What goes between {pair}: less than, greater than or equal?',
    'num.place1e9.step.unit':
      '{unit, select, mio {1 million is {u}: two groups of zeros.} other {1 billion is {u}: three groups of zeros.}}',
    'num.place1e9.step.times': 'Work out {amount} as a multiplication: {eq}',
    'num.place1e9.step.divide': 'Work out {eq}. So {n} is {amount}.',
    'num.place1e9.step.write-out': 'Write {amount} with all its digits: {v}.',
    'num.place1e9.hint.zeros': 'A million has two groups of zeros, a billion has three.',
    'num.place1e9.hint.times': '{amount} is {expr}.',
    'num.place1e9.hint.divide': 'Work out {expr}.',
    'num.place1e9.hint.write-out': 'Write both numbers with all their digits.',
    'num.place1e9.feedback.empty-dropped':
      'A group you do not hear is written 000. First draw all the groups, then fill each one.',
    'num.place1e9.feedback.million-milliarde':
      'Million and billion sound alike. 1 million = {mio}, 1 billion = {mrd}: a billion has one more group of zeros.',
    'num.place1e9.feedback.point':
      '{size, select, small {{amount} is less than {one}, not {wrong}.} other {{amount} is {whole} and a part more, not {wrong}.}} Watch the decimal point.',

    'num.order1e6.prompt.neighbour': `{dir, select, next {Which is the next full ${en.full('place')} after {n}?} other {Which is the full ${en.full('place')} just before {n}?}}`,
    'num.order1e6.prompt.line': 'Which number belongs at the question mark?',
    'num.order1e6.prompt.compare': 'Put in the right sign: {pair}',
    'num.order1e6.prompt.compare.spoken':
      'What goes between {pair}: less than, greater than or equal?',
    'num.order1e6.prompt.extreme':
      '{want, select, largest {Which number is the largest?} other {Which number is the smallest?}}',
    'num.order1e6.step.up': `From the ${en.place('place')} place on, the 9s become 0s, and the ${en.place('top')} digit goes up by 1.`,
    'num.order1e6.step.down': `From the ${en.place('place')} place on, the 0s become 9s, and the ${en.place('top')} digit goes down by 1.`,
    'num.order1e6.step.result': 'So {eq}.',
    'num.order1e6.step.between': '{n} lies between {prev} and {next}.',
    'num.order1e6.step.neighbour': `{dir, select, next {The next full ${en.full('place')} after {n} is {v}.} other {The full ${en.full('place')} just before {n} is {v}.}}`,
    'num.order1e6.step.tick': 'From {min} to {max} there are 10 steps. One step is {eq}.',
    'num.order1e6.step.count': 'The point is {k} steps after {min}: {eq}',
    'num.order1e6.step.length':
      '{a} has {la} digits, {b} has {lb} digits. The number with more digits is larger.',
    'num.order1e6.step.same-length': `Both numbers have {l} digits. From the left, they first differ in the ${en.place('place')} place: {da} and {db}.`,
    'num.order1e6.step.extreme-rule':
      'Count the digits first. If two numbers have as many digits, compare from the left.',
    'num.order1e6.step.extreme-order': 'From smallest to largest: {chain}',
    'num.order1e6.step.extreme':
      '{want, select, largest {The largest number is {x}.} other {The smallest number is {x}.}}',
    'num.order1e6.hint.step': `What happens in the ${en.place('place')} place?`,
    'num.order1e6.hint.nines':
      '9 + 1 makes 10: the 9 becomes 0, and the place to its left goes up by 1.',
    'num.order1e6.hint.zeros':
      'You cannot take anything from 0: take 1 from the place to its left. The 0 becomes 9.',
    'num.order1e6.hint.neighbour': `In a full ${en.full('place')}, all places to the right of the ${en.place('place')} place are 0.`,
    'num.order1e6.hint.neighbour-digit': `The ${en.place('place')} digit is {d}.`,
    'num.order1e6.hint.line': 'How many steps does the line have from {min} to {max}?',
    'num.order1e6.hint.tick': 'One step is {tick}.',
    'num.order1e6.hint.count-digits': 'Count the digits first.',
    'num.order1e6.hint.from-left':
      'If two numbers have as many digits, compare them from the left, digit by digit.',
    'num.order1e6.feedback.carry': `Look at the ${en.place('top')} digit too: it changes as well.`,
    'num.order1e6.feedback.neighbour': `{dir, select, next {You are looking for the full ${en.full('place')} just after {n}: only the ${en.place('place')} digit goes up by 1, everything to its right becomes 0.} other {You are looking for the full ${en.full('place')} just before {n}: the ${en.place('place')} digit stays, everything to its right becomes 0.}}`,
    'num.order1e6.feedback.tick':
      'From {min} to {max} there are 10 steps. So one step is {tick}, not {wrong}.',
    'num.order1e6.feedback.first-digit':
      'Count the digits first: the number with more digits is larger, even if it starts with a smaller digit.',

    'num.addsub.large.read-missing':
      '{op, select, plus {{a} plus what makes {c}?} other {{a} minus what makes {c}?}}',
    'num.addsub.large.prompt.missing': 'Which number is missing? {task}',
    'num.addsub.large.story':
      '{story, select, km {A car’s odometer shows {b} km. The next service is due at {a} km. How many kilometres are left?} visitors {A museum had {a} visitors in spring and {b} in summer. How many visitors were there altogether?} other {A town is building a playground for {a} francs. {b} francs have already been collected. How many francs are still missing?}}',
    'num.addsub.large.step.reverse': 'You find the missing number with {expr}.',
    'num.addsub.large.step.unit': `Work in ${en.place('place')}: {x} is ${en.count('xs', 'place')}, {y} is ${en.count('ys', 'place')}.`,
    'num.addsub.large.step.small': 'Work it out as with small numbers: {eq}',
    'num.addsub.large.step.back': `${en.count('rs', 'place')} are {r}.`,
    'num.addsub.large.step.result': 'So {eq}.',
    'num.addsub.large.step.story':
      '{eq}. {story, select, km {There are {r} km left until the service.} visitors {There were {r} visitors altogether.} other {{r} francs are still missing.}}',
    'num.addsub.large.hint.reverse': 'Work backwards: {expr}.',
    'num.addsub.large.hint.unit': `Think in ${en.place('place')}: {x} is ${en.count('xs', 'place')}.`,
    'num.addsub.large.hint.small': `Work out {expr}, then say the unit again: ${en.place('place')}.`,
    'num.addsub.large.feedback.misaligned': `Say the unit as well: {a} is ${en.count('as', 'place')}, {b} is ${en.count('bs', 'place')}.`,
    'num.addsub.large.feedback.smaller-from-larger':
      '{b} is taken away, so less than {less} is left. Work in steps: {steps}.',
    'num.addsub.large.feedback.complement':
      'Check: {check}. That is more than {c}. Fill each digit up to 9 only, and only the last digit before the zeros up to 10.',
  },
  rm: {
    'num.large.group':
      '{unit, select, mrd {{k, plural, one {# milliarda} other {# milliardas}}} mio {{k, plural, one {# milliun} other {# milliuns}}} th {{k} milli} other {{k}}}',
    'num.large.group-digits':
      '{unit, select, mrd {milliardas} mio {milliuns} th {millers} other {unitads}}: {digits}',
    'num.large.pair': '{a} e {b}',
    'num.large.read':
      '{rel, select, lt {{a} è pli pitschen che {b}} gt {{a} è pli grond che {b}} other {{a} è egual a {b}}}',
    'num.large.amount':
      '{unit, select, mio {{k, plural, one {# milliun} other {# milliuns}}} other {{k, plural, one {# milliarda} other {# milliardas}}}}',
    'num.large.amount.spoken':
      '{unit, select, mio {{k, plural, one {# milliun} other {# milliuns}}} other {{k, plural, one {# milliarda} other {# milliardas}}}}',
    'num.large.unit-short': '{unit, select, mio {milliuns} other {milliardas}}',
    'num.large.prompt.table': 'Tge dumber stat en la tabella da posiziuns?',
    'num.large.prompt.heard': 'Scriva sco dumber: {heard}',
    'num.large.prompt.digit': 'Tge valur ha la cifra {d} en {n}?',
    'num.large.step.groups': 'Emplenescha las gruppas da trais cifras da sanestra: {list}.',
    'num.large.step.pad': 'Mintga gruppa suenter l’emprima ha trais cifras: {g} daventa {gp}.',
    'num.large.step.empty': 'Ina gruppa che ins na auda betg sa scriva 000.',
    'num.large.step.number': 'Il dumber è {n}.',
    'num.large.step.read-table': 'Legia la tabella en gruppas da trais cifras: {list}.',
    'num.large.step.digit-place': `La cifra {d} è la cifra ${rm.of('place')}.`,
    'num.large.step.digit-value': `La cifra {d} ${rm.of('place')} vala {value}.`,
    'num.large.step.sign': 'Pia {rel}.',
    'num.large.hint.groups':
      'Scriva l’emprim la gruppa dals millers, lura la gruppa da las unitads cun trais cifras.',
    'num.large.hint.groups-all':
      'Dissegna l’emprim tut las gruppas: milliardas, milliuns, millers, unitads. Mintga gruppa suenter l’emprima ha trais cifras.',
    'num.large.hint.first-group': 'L’emprima gruppa è {g}.',
    'num.large.hint.table': 'Legia il dumber en gruppas da trais cifras, partind da dretga.',
    'num.large.hint.digit':
      'Dumbra las posiziuns da dretga: unitads, dieschers, tschientaners, millers e uschia vinavant.',
    'num.large.feedback.not-padded':
      'Mintga gruppa suenter l’emprima ha trais cifras. Scriva {g} sco {gp}.',
    'num.large.feedback.sign-reversed':
      'La vart averta dal segn mussa vers il dumber pli grond. Tge dumber è pli grond?',

    'num.place1e6.prompt.bundle': `Tge dumber è quai: ${rm.count('a', 'high')} e ${rm.count('b', 'low')}?`,
    'num.place1e6.prompt.million-count': `Quants ${rm.neigh('place')} dat 1 milliun?`,
    'num.place1e6.prompt.million-value': `Quant èn ${rm.count('k', 'place')}?`,
    'num.place1e6.step.bundle-part': `${rm.count('k', 'place')} èn {v}.`,
    'num.place1e6.step.bundle-sum': 'Ensemen: {eq}',
    'num.place1e6.step.million': `1 milliun è {m}, ed ${rm.count('one', 'place')} è {u}.`,
    'num.place1e6.step.million-count': `{eq}, pia è 1 milliun egual a ${rm.count('k', 'place')}.`,
    'num.place1e6.step.million-value': `${rm.count('k', 'place')} èn {eq}, pia 1 milliun.`,
    'num.place1e6.hint.bundle': 'Quinta mintga part per sai e fa lura la summa.',
    'num.place1e6.hint.million': '1 milliun = {m}',
    'num.place1e6.hint.million-zeros': 'Quantas giadas va {u} en 1 milliun? Dumbra las nullas.',
    'num.place1e6.hint.times': 'Quinta {expr}: Fa la summa da las nullas dad omadus dumbers.',
    'num.place1e6.feedback.as-heard':
      '«Milli» di mo, nua che la gruppa dals millers finescha. Il {b} tutga en la gruppa da las unitads, betg suenter trais nullas.',
    'num.place1e6.feedback.reversed':
      'Scriva en mintga gruppa las cifras en l’urden che ti las dis. Legia tes dumber anc ina giada ad auta vusch.',

    'num.place1e9.prompt.unit': 'Scriva cun tut las cifras: {amount}',
    'num.place1e9.prompt.tounit':
      '{unit, select, mio {Quants milliuns èn {n}?} other {Quantas milliardas èn {n}?}}',
    'num.place1e9.prompt.compare': 'Metta il segn correct: {pair}',
    'num.place1e9.prompt.compare.spoken':
      'Tge tutga tranter {pair}: pli pitschen che, pli grond che u egual?',
    'num.place1e9.step.unit':
      '{unit, select, mio {1 milliun è {u}: duas gruppas cun nullas.} other {1 milliarda è {u}: trais gruppas cun nullas.}}',
    'num.place1e9.step.times': 'Quinta {amount} sco multiplicaziun: {eq}',
    'num.place1e9.step.divide': 'Quinta {eq}. Pia èn {n} egual a {amount}.',
    'num.place1e9.step.write-out': 'Scriva {amount} cun tut las cifras: {v}.',
    'num.place1e9.hint.zeros': 'In milliun ha duas gruppas cun nullas, ina milliarda trais.',
    'num.place1e9.hint.times': '{amount} èn {expr}.',
    'num.place1e9.hint.divide': 'Quinta {expr}.',
    'num.place1e9.hint.write-out': 'Scriva omadus dumbers cun tut las cifras.',
    'num.place1e9.feedback.empty-dropped':
      'Ina gruppa che ins na auda betg sa scriva 000. Dissegna l’emprim tut las gruppas ed emplenescha lura mintgina.',
    'num.place1e9.feedback.million-milliarde':
      'Milliun e milliarda tunan sumegliant. 1 milliun = {mio}, 1 milliarda = {mrd}: la milliarda ha ina gruppa cun nullas dapli.',
    'num.place1e9.feedback.point':
      '{size, select, small {{amount} è main che {one}, betg {wrong}.} other {{amount} èn {whole} ed anc ina part, betg {wrong}.}} Fa attenziun al punct decimal.',

    'num.order1e6.prompt.neighbour': `{dir, select, next {Tge dumber radund da ${rm.neigh('place')} vegn directamain suenter {n}?} other {Tge dumber radund da ${rm.neigh('place')} vegn directamain avant {n}?}}`,
    'num.order1e6.prompt.line': 'Tge dumber tutga tar il segn da dumonda?',
    'num.order1e6.prompt.compare': 'Metta il segn correct: {pair}',
    'num.order1e6.prompt.compare.spoken':
      'Tge tutga tranter {pair}: pli pitschen che, pli grond che u egual?',
    'num.order1e6.prompt.extreme':
      '{want, select, largest {Tge dumber è il pli grond?} other {Tge dumber è il pli pitschen?}}',
    'num.order1e6.step.up': `A partir da la cifra ${rm.of('place')} daventan ils 9 nullas, e la cifra ${rm.of('top')} crescha per 1.`,
    'num.order1e6.step.down': `A partir da la cifra ${rm.of('place')} daventan las nullas 9, e la cifra ${rm.of('top')} sa reducescha per 1.`,
    'num.order1e6.step.result': 'Pia {eq}.',
    'num.order1e6.step.between': '{n} è tranter {prev} e {next}.',
    'num.order1e6.step.neighbour': `{dir, select, next {Il dumber radund da ${rm.neigh('place')} directamain suenter {n} è {v}.} other {Il dumber radund da ${rm.neigh('place')} directamain avant {n} è {v}.}}`,
    'num.order1e6.step.tick': 'Da {min} fin {max} datti 10 intervals. In interval è {eq}.',
    'num.order1e6.step.count': 'Il punct è {k} intervals suenter {min}: {eq}',
    'num.order1e6.step.length':
      '{a} ha {la} cifras, {b} ha {lb} cifras. Il dumber cun dapli cifras è il pli grond.',
    'num.order1e6.step.same-length': `Omadus dumbers han {l} cifras. Da sanestra sa distinguan els l’emprim tar la cifra ${rm.of('place')}: {da} e {db}.`,
    'num.order1e6.step.extreme-rule':
      'Dumbra l’emprim las cifras. Sch’i èn tantas sco tantas, cumpareglia da sanestra.',
    'num.order1e6.step.extreme-order': 'Dal pli pitschen al pli grond: {chain}',
    'num.order1e6.step.extreme':
      '{want, select, largest {Il dumber il pli grond è {x}.} other {Il dumber il pli pitschen è {x}.}}',
    'num.order1e6.hint.step': `Tge capita tar la cifra ${rm.of('place')}?`,
    'num.order1e6.hint.nines':
      '9 + 1 fa 10: il 9 daventa 0, e la posiziun a sanestra crescha per 1.',
    'num.order1e6.hint.zeros':
      'Da 0 pos ti prender davent nagut: prenda 1 da la posiziun a sanestra. Il 0 daventa 9.',
    'num.order1e6.hint.neighbour': `En in dumber radund da ${rm.neigh('place')} èn tut las posiziuns a dretga da la cifra ${rm.of('place')} 0.`,
    'num.order1e6.hint.neighbour-digit': `La cifra ${rm.of('place')} è {d}.`,
    'num.order1e6.hint.line': 'Quants intervals ha la lingia da {min} fin {max}?',
    'num.order1e6.hint.tick': 'In interval è {tick}.',
    'num.order1e6.hint.count-digits': 'Dumbra l’emprim las cifras.',
    'num.order1e6.hint.from-left':
      'Han dus dumbers tantas cifras sco tantas, als cumpareglia da sanestra, cifra per cifra.',
    'num.order1e6.feedback.carry': `Guarda era la cifra ${rm.of('top')}: Ella sa mida era.`,
    'num.order1e6.feedback.neighbour': `{dir, select, next {Ins tschertga il dumber radund da ${rm.neigh('place')} directamain suenter {n}: Mo la cifra ${rm.of('place')} crescha per 1, tut a dretga daventa 0.} other {Ins tschertga il dumber radund da ${rm.neigh('place')} directamain avant {n}: La cifra ${rm.of('place')} resta, tut a dretga daventa 0.}}`,
    'num.order1e6.feedback.tick':
      'Da {min} fin {max} datti 10 intervals. In interval è pia {tick}, betg {wrong}.',
    'num.order1e6.feedback.first-digit':
      'Dumbra l’emprim las cifras: Il dumber cun dapli cifras è il pli grond, er sch’el cumenza cun ina cifra pli pitschna.',

    'num.addsub.large.read-missing':
      '{op, select, plus {{a} plus quant dat {c}?} other {{a} minus quant dat {c}?}}',
    'num.addsub.large.prompt.missing': 'Tge dumber manca? {task}',
    'num.addsub.large.story':
      '{story, select, km {Il dumbrakilometers dad in auto mussa {b} km. Il proxim servetsch è previs tar {a} km. Quants kilometers mancan anc?} visitors {In museum ha gì {a} visitaders en la primavaira e {b} en la stad. Quants visitaders en tut?} other {Ina vischnanca construescha ina plazza da giugar per {a} francs. {b} francs èn gia ramassads. Quants francs mancan anc?}}',
    'num.addsub.large.step.reverse': 'Il dumber che manca chattas ti cun {expr}.',
    'num.addsub.large.step.unit': `Quinta en ${rm.neigh('place')}: {x} èn ${rm.count('xs', 'place')}, {y} èn ${rm.count('ys', 'place')}.`,
    'num.addsub.large.step.small': 'Quinta sco cun pitschens dumbers: {eq}',
    'num.addsub.large.step.back': `${rm.count('rs', 'place')} èn {r}.`,
    'num.addsub.large.step.result': 'Pia {eq}.',
    'num.addsub.large.step.story':
      '{eq}. {story, select, km {Fin al servetsch mancan anc {r} km.} visitors {En tut èn vegnids {r} visitaders.} other {I mancan anc {r} francs.}}',
    'num.addsub.large.hint.reverse': 'Quinta enavos: {expr}.',
    'num.addsub.large.hint.unit': `Pensa en ${rm.neigh('place')}: {x} èn ${rm.count('xs', 'place')}.`,
    'num.addsub.large.hint.small': `Quinta {expr} e numna lura puspè l’unitad: ${rm.neigh('place')}.`,
    'num.addsub.large.feedback.misaligned': `Numna era l’unitad: {a} èn ${rm.count('as', 'place')}, {b} èn ${rm.count('bs', 'place')}.`,
    'num.addsub.large.feedback.smaller-from-larger':
      'I vegn prendì davent {b}, pia resta main che {less}. Quinta pass per pass: {steps}.',
    'num.addsub.large.feedback.complement':
      'Verificaziun: {check}. Quai è dapli che {c}. Cumpletta mintga cifra mo fin 9, mo l’ultima cifra avant las nullas fin 10.',
  },
}
