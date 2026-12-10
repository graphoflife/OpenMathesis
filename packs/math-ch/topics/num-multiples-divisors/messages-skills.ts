/**
 * Messages of the items of num.multiples, num.divisors, num.divisibility,
 * num.primes and num.prime-factors (theory.md sections 5, 6 and 8;
 * vocabulary: section 9). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

/** French spacing: a narrow no-break space before ? ! ; and a no-break space before :. */
const french = (m: Readonly<Record<string, string>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(m).map(([k, v]) => [
      k,
      v.replace(/ ([?!;])/g, `${NNBSP}$1`).replace(/ :/g, `${NBSP}:`),
    ]),
  )

/** `{d, plural, =2 {…} … other {…}}` over the divisors of num.divisibility (6 is `other`). */
function rules(
  texts: Readonly<
    Record<'2' | '5' | '10' | '100' | '1000' | '4' | '25' | '50' | '8' | '3' | '9' | '6', string>
  >,
) {
  const branches = Object.entries(texts).map(
    ([d, text]) => `${d === '6' ? 'other' : `=${d}`} {${text}}`,
  )
  return `{d, plural, ${branches.join(' ')}}`
}

export const skillMessages: Messages = {
  'de-CH': {
    'num.multiples-divisors.yes': 'Ja',
    'num.multiples-divisors.no': 'Nein',
    'num.multiples-divisors.read-factor': '{n} ist {a} mal wie viel?',

    'num.multiples.prompt.next':
      'Die Reihe von {n} geht so: {row}. Welche Zahl kommt als Nächstes?',
    'num.multiples.prompt.which': 'Welche Zahl ist ein Vielfaches von {n}?',
    'num.multiples.prompt.largest':
      'Welches ist das grösste Vielfache von {n}, das höchstens {limit} ist?',
    'num.multiples.prompt.common': 'Welche Zahl ist ein Vielfaches von {a} und auch von {b}?',
    'num.multiples.step.row': 'In der Reihe von {n} wird jede Zahl um {n} grösser.',
    'num.multiples.step.next': 'Die nächste Zahl: {eq}.',
    'num.multiples.step.rule':
      'Ein Vielfaches von {n} kommt in der Reihe von {n} vor: Es lässt sich ohne Rest durch {n} teilen.',
    'num.multiples.step.divisor':
      '{d} ist kleiner als {n}: {d} ist ein Teiler von {n}, kein Vielfaches.',
    'num.multiples.step.is': '{eq}, also ist {m} ein Vielfaches von {n}.',
    'num.multiples.step.times': '{fits} ist höchstens {limit}, aber {over} ist schon zu gross.',
    'num.multiples.step.largest': 'Das grösste Vielfache von {n} bis {limit} ist {m}.',
    'num.multiples.step.common-rule':
      'Ein gemeinsames Vielfaches kommt in der Reihe von {a} und in der Reihe von {b} vor.',
    'num.multiples.step.common': '{ea} und {eb}: {m} ist ein gemeinsames Vielfaches.',
    'num.multiples.hint.step': 'In der Reihe wird jede Zahl um {n} grösser.',
    'num.multiples.hint.add': 'Rechne {expr}.',
    'num.multiples.hint.which': 'Teile jede Zahl durch {n}. Wo bleibt kein Rest?',
    'num.multiples.hint.row': 'Die Reihe von {n} beginnt so: {row} …',
    'num.multiples.hint.largest': 'Wie oft passt {n} in {limit}?',
    'num.multiples.hint.fits':
      'Gehe in der Reihe von {n} weiter, bis du über {limit} kommst. Nimm die Zahl davor.',
    'num.multiples.feedback.divisor':
      '{d} ist ein Teiler von {n}, kein Vielfaches. Die Vielfachen von {n} sind {row} und so weiter.',

    'num.divisors.prompt.pair': 'Ergänze das Teilerpaar: {task}',
    'num.divisors.prompt.which': 'Welche Zahl ist ein Teiler von {n}?',
    'num.divisors.prompt.count': 'Wie viele Teiler hat {n}? Zähle 1 und {n} mit.',
    'num.divisors.prompt.largest':
      'Welches ist der grösste Teiler von {n}, der kleiner als {n} ist?',
    'num.divisors.step.fact': 'Suche in der Reihe von {a}: {eq}.',
    'num.divisors.step.pair': '{eq}: {a} und {b} sind ein Teilerpaar von {n}.',
    'num.divisors.step.multiple':
      '{m} ist grösser als {n}: {m} ist ein Vielfaches von {n}, kein Teiler.',
    'num.divisors.step.is': '{eq} geht ohne Rest auf: {d} ist ein Teiler von {n}.',
    'num.divisors.step.pairs': 'Suche die Teilerpaare von 1 an, bis sie sich treffen: {pairs}.',
    'num.divisors.step.square': '{eq}: {r} bildet mit sich selbst ein Paar und zählt nur einmal.',
    'num.divisors.step.list': 'Die Teiler von {n} sind {list}. Das sind {k} Teiler.',
    'num.divisors.step.smallest': 'Der kleinste Teiler von {n} ausser 1 ist {p}: {eq}.',
    'num.divisors.step.largest':
      '{p} und {q} sind ein Teilerpaar. Zum kleinsten Teiler gehört der grösste: {q}.',
    'num.divisors.hint.pair':
      'Mit welcher Zahl musst du {a} multiplizieren, damit {n} herauskommt?',
    'num.divisors.hint.divide': 'Rechne {expr}.',
    'num.divisors.hint.which': 'Teile {n} durch jede Zahl. Wo bleibt kein Rest?',
    'num.divisors.hint.size': 'Ein Teiler von {n} ist nie grösser als {n}.',
    'num.divisors.hint.pairs':
      'Suche Paare: 1 mal {n}, 2 mal …, 3 mal … Höre auf, wenn sich die Paare treffen.',
    'num.divisors.hint.both': 'Zähle bei jedem Paar beide Zahlen.',
    'num.divisors.hint.smallest': 'Suche den kleinsten Teiler von {n}, der grösser als 1 ist.',
    'num.divisors.hint.partner': 'Der Partner des kleinsten Teilers ist der grösste Teiler.',
    'num.divisors.feedback.multiple':
      '{m} ist ein Vielfaches von {n}, kein Teiler. Ein Teiler von {n} ist höchstens {n}.',
    'num.divisors.feedback.half':
      'Bei jedem Paar zählen beide Zahlen. Zu {d} gehört auch {partner}: {eq}.',

    'num.divisibility.prompt.yesno': 'Ist {n} durch {d} teilbar?',
    'num.divisibility.prompt.pick': 'Welche Zahl ist durch {d} teilbar?',
    'num.divisibility.step.rule': rules({
      2: 'Durch 2 teilbar: Die letzte Ziffer ist gerade (0, 2, 4, 6 oder 8).',
      5: 'Durch 5 teilbar: Die letzte Ziffer ist 0 oder 5.',
      10: 'Durch 10 teilbar: Die letzte Ziffer ist 0.',
      100: 'Durch 100 teilbar: Die letzten zwei Ziffern sind 00.',
      1000: 'Durch 1000 teilbar: Die letzten drei Ziffern sind 000.',
      4: 'Durch 4 teilbar: Die Zahl aus den letzten zwei Ziffern ist durch 4 teilbar.',
      25: 'Durch 25 teilbar: Die letzten zwei Ziffern sind 00, 25, 50 oder 75.',
      50: 'Durch 50 teilbar: Die letzten zwei Ziffern sind 00 oder 50.',
      8: 'Durch 8 teilbar: Die Zahl aus den letzten drei Ziffern ist durch 8 teilbar.',
      3: 'Durch 3 teilbar: Die Quersumme ist durch 3 teilbar.',
      9: 'Durch 9 teilbar: Die Quersumme ist durch 9 teilbar.',
      6: 'Durch 6 teilbar: Die Zahl ist durch 2 und durch 3 teilbar.',
    }),
    'num.divisibility.step.end':
      '{k, plural, one {Die letzte Ziffer von {n} ist {end}.} =2 {Die letzten zwei Ziffern von {n} sind {end}.} other {Die letzten drei Ziffern von {n} sind {end}.}}',
    'num.divisibility.step.sum': 'Die Quersumme von {n}: {sum}.',
    'num.divisibility.step.part':
      '{yes, select, yes {{x} ist durch {d} teilbar.} other {{x} ist nicht durch {d} teilbar.}}',
    'num.divisibility.step.verdict':
      '{yes, select, yes {Also ist {n} durch {d} teilbar.} other {Also ist {n} nicht durch {d} teilbar.}}',
    'num.divisibility.step.only': 'Nur {m} erfüllt die Regel: {m} ist durch {d} teilbar.',
    'num.divisibility.feedback.last-digit':
      'Bei {d} hilft die letzte Ziffer nicht: {ex} endet auf {d}, ist aber nicht durch {d} teilbar. Bilde die Quersumme.',

    'num.primes.prompt.yesno': 'Ist {n} eine Primzahl?',
    'num.primes.prompt.pick':
      '{want, select, prime {Welche Zahl ist eine Primzahl?} other {Welche Zahl ist keine Primzahl?}}',
    'num.primes.prompt.factor': '{n} ist keine Primzahl. Ergänze: {task}',
    'num.primes.prompt.count': 'Wie viele Primzahlen gibt es von {from} bis {to}?',
    'num.primes.step.one':
      '1 hat nur einen Teiler, nämlich 1. Eine Primzahl hat genau zwei Teiler. Also ist 1 keine Primzahl.',
    'num.primes.step.test':
      '{k, plural, one {Prüfe, ob {list} die Zahl {n} teilt.} other {Prüfe, ob eine der Zahlen {list} die Zahl {n} teilt.}}',
    'num.primes.step.none':
      'Keine davon teilt {n}. Grössere musst du nicht prüfen, denn {sq} ist schon grösser als {n}.',
    'num.primes.step.is-prime': '{n} hat nur die Teiler 1 und {n}: {n} ist eine Primzahl.',
    'num.primes.step.divisible': '{n} ist durch {p} teilbar: {eq}.',
    'num.primes.step.not-prime':
      '{n} hat mehr als zwei Teiler, zum Beispiel 1, {p} und {n}: {n} ist keine Primzahl.',
    'num.primes.step.others': 'Die anderen Zahlen lassen sich zerlegen: {list}.',
    'num.primes.step.others-prime': 'Die anderen Zahlen sind Primzahlen: {list}.',
    'num.primes.step.divide': 'Rechne {eq}.',
    'num.primes.step.factor-result': '{eq}, also ist {n} keine Primzahl.',
    'num.primes.step.sieve':
      'Streiche die 1 und alle Vielfachen von 2, 3, 5 und 7, aber nicht 2, 3, 5 und 7 selbst. Übrig bleiben die Primzahlen.',
    'num.primes.step.range':
      'Die Primzahlen von {from} bis {to}: {list}. {k, plural, one {Das ist # Primzahl.} other {Das sind # Primzahlen.}}',
    'num.primes.hint.test': 'Prüfe, ob 2, 3, 5 oder 7 die Zahl teilt.',
    'num.primes.hint.try': 'Versuche es mit {p}.',
    'num.primes.hint.only': 'Findest du einen Teiler von {n} ausser 1 und {n}?',
    'num.primes.hint.one': 'Wie viele Teiler hat 1?',
    'num.primes.hint.two': 'Eine Primzahl hat genau zwei verschiedene Teiler.',
    'num.primes.hint.three': 'Ungerade genügt nicht. Prüfe auch 3 und 7.',
    'num.primes.hint.chart': 'Streiche auf der Hundertertafel die Vielfachen von 2, 3, 5 und 7.',
    'num.primes.feedback.odd': '{m} ist ungerade, aber keine Primzahl: {eq}.',
    'num.primes.feedback.one': '1 ist keine Primzahl, denn 1 hat nur einen Teiler.',

    'num.prime-factors.prompt.choice': 'Welches ist die Primfaktorzerlegung von {n}?',
    'num.prime-factors.prompt.tree':
      'Im Faktorbaum von {n} fehlt eine Zahl. Welche Zahl gehört in das Feld mit dem Fragezeichen?',
    'num.prime-factors.prompt.exponent':
      'Wie oft kommt der Primfaktor {p} in der Primfaktorzerlegung von {n} vor?',
    'num.prime-factors.prompt.gcd': 'Es gilt {fa} und {fb}. Bestimme den ggT von {a} und {b}.',
    'num.prime-factors.prompt.gcd.spoken':
      'Es gilt {fa} und {fb}. Bestimme den grössten gemeinsamen Teiler von {a} und {b}.',
    'num.prime-factors.prompt.lcm': 'Es gilt {fa} und {fb}. Bestimme das kgV von {a} und {b}.',
    'num.prime-factors.prompt.lcm.spoken':
      'Es gilt {fa} und {fb}. Bestimme das kleinste gemeinsame Vielfache von {a} und {b}.',
    'num.prime-factors.step.tree':
      'Zerlege {n} in zwei Faktoren und zerlege weiter, bis nur noch Primzahlen übrig sind.',
    'num.prime-factors.step.collect': 'Die Enden des Baums sind die Primfaktoren: {eq}.',
    'num.prime-factors.step.power': 'Gleiche Primfaktoren schreibst du als Potenz: {eq}.',
    'num.prime-factors.step.multiply': 'Unter dem Feld stehen seine zwei Faktoren: {eq}.',
    'num.prime-factors.step.divide':
      'Das Feld mal die Zahl daneben ergibt die Zahl darüber. Rechne also {eq}.',
    'num.prime-factors.step.tree-done': 'In das Feld gehört {x}. Alle Enden sind Primzahlen: {eq}.',
    'num.prime-factors.step.ladder':
      '{rest, plural, =1 {Teile durch {p}, solange es geht: {list}. Es bleibt 1.} other {Teile durch {p}, solange es geht: {list}. {rest} ist nicht mehr durch {p} teilbar.}}',
    'num.prime-factors.step.count': '{p} kommt {k}-mal vor: {eq}.',
    'num.prime-factors.step.shared':
      'Nimm die Primfaktoren, die beide Zahlen haben, jeden mit dem kleineren Exponenten: {eq}.',
    'num.prime-factors.step.all':
      'Nimm jeden Primfaktor, der vorkommt, mit dem grösseren Exponenten: {eq}.',
    'num.prime-factors.hint.leaves': 'Alle Faktoren müssen Primzahlen sein.',
    'num.prime-factors.hint.multiply': 'Multipliziere zur Probe: Ergibt das Produkt {n}?',
    'num.prime-factors.hint.tree': 'Jede Zahl im Baum ist das Produkt der zwei Zahlen darunter.',
    'num.prime-factors.hint.below': 'Multipliziere die zwei Zahlen unter dem Feld.',
    'num.prime-factors.hint.above': 'Teile die Zahl über dem Feld durch die Zahl daneben.',
    'num.prime-factors.hint.ladder': 'Teile durch {p}, solange es ohne Rest geht.',
    'num.prime-factors.hint.count': 'Zähle, wie oft du durch {p} teilen konntest.',
    'num.prime-factors.hint.gcd': 'Nimm nur die Primfaktoren, die in beiden Zerlegungen vorkommen.',
    'num.prime-factors.hint.lcm':
      'Nimm jeden Primfaktor, der vorkommt, so oft wie in der Zerlegung, die ihn am häufigsten hat.',
    'num.prime-factors.feedback.composite':
      '{c} ist keine Primzahl: {eq}. Zerlege weiter, bis alle Faktoren Primzahlen sind.',
    'num.prime-factors.feedback.lost':
      'Multipliziere zur Probe: {eq}, nicht {n}. Ein Primfaktor kommt mehrmals vor.',
    'num.prime-factors.feedback.one': '1 ist keine Primzahl und gehört nicht in die Zerlegung.',
    'num.prime-factors.feedback.swapped':
      'Multipliziere zur Probe: {eq}, nicht {n}. Unten steht der Primfaktor, oben steht, wie oft er vorkommt.',
  },

  'fr-CH': french({
    'num.multiples-divisors.yes': 'Oui',
    'num.multiples-divisors.no': 'Non',
    'num.multiples-divisors.read-factor': '{n} égale {a} fois combien ?',

    'num.multiples.prompt.next':
      'La suite de {n} continue ainsi : {row}. Quel est le nombre suivant ?',
    'num.multiples.prompt.which': 'Quel nombre est un multiple de {n} ?',
    'num.multiples.prompt.largest':
      'Quel est le plus grand multiple de {n} qui ne dépasse pas {limit} ?',
    'num.multiples.prompt.common': 'Quel nombre est un multiple de {a} et aussi de {b} ?',
    'num.multiples.step.row': 'Dans la suite de {n}, chaque nombre augmente de {n}.',
    'num.multiples.step.next': 'Le nombre suivant : {eq}.',
    'num.multiples.step.rule':
      'Un multiple de {n} se trouve dans la suite de {n} : on peut le diviser par {n} sans reste.',
    'num.multiples.step.divisor':
      '{d} est plus petit que {n} : {d} est un diviseur de {n}, pas un multiple.',
    'num.multiples.step.is': '{eq}, donc {m} est un multiple de {n}.',
    'num.multiples.step.times': '{fits} ne dépasse pas {limit}, mais {over} est déjà trop grand.',
    'num.multiples.step.largest': 'Le plus grand multiple de {n} jusqu’à {limit} est {m}.',
    'num.multiples.step.common-rule':
      'Un multiple commun se trouve dans la suite de {a} et dans la suite de {b}.',
    'num.multiples.step.common': '{ea} et {eb} : {m} est un multiple commun.',
    'num.multiples.hint.step': 'Dans la suite, chaque nombre augmente de {n}.',
    'num.multiples.hint.add': 'Calcule {expr}.',
    'num.multiples.hint.which': 'Divise chaque nombre par {n}. Où ne reste-t-il rien ?',
    'num.multiples.hint.row': 'La suite de {n} commence ainsi : {row}…',
    'num.multiples.hint.largest': 'Combien de fois {n} entre-t-il dans {limit} ?',
    'num.multiples.hint.fits':
      'Avance dans la suite de {n} jusqu’à dépasser {limit}. Prends le nombre d’avant.',
    'num.multiples.feedback.divisor':
      '{d} est un diviseur de {n}, pas un multiple. Les multiples de {n} sont {row}, et ainsi de suite.',

    'num.divisors.prompt.pair': 'Complète la paire de diviseurs : {task}',
    'num.divisors.prompt.which': 'Quel nombre est un diviseur de {n} ?',
    'num.divisors.prompt.count': 'Combien de diviseurs {n} a-t-il ? Compte aussi 1 et {n}.',
    'num.divisors.prompt.largest':
      'Quel est le plus grand diviseur de {n} qui est plus petit que {n} ?',
    'num.divisors.step.fact': 'Cherche dans la suite de {a} : {eq}.',
    'num.divisors.step.pair': '{eq} : {a} et {b} forment une paire de diviseurs de {n}.',
    'num.divisors.step.multiple':
      '{m} est plus grand que {n} : {m} est un multiple de {n}, pas un diviseur.',
    'num.divisors.step.is': '{eq} sans reste : {d} est un diviseur de {n}.',
    'num.divisors.step.pairs':
      'Cherche les paires de diviseurs à partir de 1, jusqu’à ce qu’elles se rejoignent : {pairs}.',
    'num.divisors.step.square':
      '{eq} : {r} forme une paire avec lui-même et ne compte qu’une fois.',
    'num.divisors.step.list': 'Les diviseurs de {n} sont {list}. Cela fait {k} diviseurs.',
    'num.divisors.step.smallest': 'Le plus petit diviseur de {n} à part 1 est {p} : {eq}.',
    'num.divisors.step.largest':
      '{p} et {q} forment une paire de diviseurs. Le plus petit diviseur va avec le plus grand : {q}.',
    'num.divisors.hint.pair': 'Par quel nombre faut-il multiplier {a} pour obtenir {n} ?',
    'num.divisors.hint.divide': 'Calcule {expr}.',
    'num.divisors.hint.which': 'Divise {n} par chaque nombre. Où ne reste-t-il rien ?',
    'num.divisors.hint.size': 'Un diviseur de {n} n’est jamais plus grand que {n}.',
    'num.divisors.hint.pairs':
      'Cherche des paires : 1 fois {n}, 2 fois…, 3 fois… Arrête-toi quand les paires se rejoignent.',
    'num.divisors.hint.both': 'Dans chaque paire, compte les deux nombres.',
    'num.divisors.hint.smallest': 'Cherche le plus petit diviseur de {n} plus grand que 1.',
    'num.divisors.hint.partner': 'Le partenaire du plus petit diviseur est le plus grand diviseur.',
    'num.divisors.feedback.multiple':
      '{m} est un multiple de {n}, pas un diviseur. Un diviseur de {n} vaut au plus {n}.',
    'num.divisors.feedback.half':
      'Dans chaque paire, les deux nombres comptent. Avec {d} va aussi {partner} : {eq}.',

    'num.divisibility.prompt.yesno': '{n} est-il divisible par {d} ?',
    'num.divisibility.prompt.pick': 'Quel nombre est divisible par {d} ?',
    'num.divisibility.step.rule': rules({
      2: 'Divisible par 2 : le dernier chiffre est pair (0, 2, 4, 6 ou 8).',
      5: 'Divisible par 5 : le dernier chiffre est 0 ou 5.',
      10: 'Divisible par 10 : le dernier chiffre est 0.',
      100: 'Divisible par 100 : les deux derniers chiffres sont 00.',
      1000: 'Divisible par 1000 : les trois derniers chiffres sont 000.',
      4: 'Divisible par 4 : le nombre formé par les deux derniers chiffres est divisible par 4.',
      25: 'Divisible par 25 : les deux derniers chiffres sont 00, 25, 50 ou 75.',
      50: 'Divisible par 50 : les deux derniers chiffres sont 00 ou 50.',
      8: 'Divisible par 8 : le nombre formé par les trois derniers chiffres est divisible par 8.',
      3: 'Divisible par 3 : la somme des chiffres est divisible par 3.',
      9: 'Divisible par 9 : la somme des chiffres est divisible par 9.',
      6: 'Divisible par 6 : le nombre est divisible par 2 et par 3.',
    }),
    'num.divisibility.step.end':
      '{k, plural, one {Le dernier chiffre de {n} est {end}.} =2 {Les deux derniers chiffres de {n} sont {end}.} other {Les trois derniers chiffres de {n} sont {end}.}}',
    'num.divisibility.step.sum': 'La somme des chiffres de {n} : {sum}.',
    'num.divisibility.step.part':
      '{yes, select, yes {{x} est divisible par {d}.} other {{x} n’est pas divisible par {d}.}}',
    'num.divisibility.step.verdict':
      '{yes, select, yes {Donc {n} est divisible par {d}.} other {Donc {n} n’est pas divisible par {d}.}}',
    'num.divisibility.step.only': 'Seul {m} respecte le critère : {m} est divisible par {d}.',
    'num.divisibility.feedback.last-digit':
      'Pour {d}, le dernier chiffre ne suffit pas : {ex} se termine par {d}, mais n’est pas divisible par {d}. Calcule la somme des chiffres.',

    'num.primes.prompt.yesno': '{n} est-il un nombre premier ?',
    'num.primes.prompt.pick':
      '{want, select, prime {Quel nombre est un nombre premier ?} other {Quel nombre n’est pas un nombre premier ?}}',
    'num.primes.prompt.factor': '{n} n’est pas un nombre premier. Complète : {task}',
    'num.primes.prompt.count': 'Combien y a-t-il de nombres premiers de {from} à {to} ?',
    'num.primes.step.one':
      '1 n’a qu’un seul diviseur : 1. Un nombre premier a exactement deux diviseurs. Donc 1 n’est pas un nombre premier.',
    'num.primes.step.test':
      '{k, plural, one {Vérifie si {list} divise {n}.} other {Vérifie si l’un des nombres {list} divise {n}.}}',
    'num.primes.step.none':
      'Aucun ne divise {n}. Inutile de tester plus loin, car {sq} est déjà plus grand que {n}.',
    'num.primes.step.is-prime': '{n} n’a que les diviseurs 1 et {n} : {n} est un nombre premier.',
    'num.primes.step.divisible': '{n} est divisible par {p} : {eq}.',
    'num.primes.step.not-prime':
      '{n} a plus de deux diviseurs, par exemple 1, {p} et {n} : {n} n’est pas un nombre premier.',
    'num.primes.step.others': 'Les autres nombres se décomposent : {list}.',
    'num.primes.step.others-prime': 'Les autres nombres sont premiers : {list}.',
    'num.primes.step.divide': 'Calcule {eq}.',
    'num.primes.step.factor-result': '{eq}, donc {n} n’est pas un nombre premier.',
    'num.primes.step.sieve':
      'Barre 1 et tous les multiples de 2, 3, 5 et 7, mais pas 2, 3, 5 et 7 eux-mêmes. Il reste les nombres premiers.',
    'num.primes.step.range':
      'Les nombres premiers de {from} à {to} : {list}. {k, plural, one {Cela fait # nombre premier.} other {Cela fait # nombres premiers.}}',
    'num.primes.hint.test': 'Vérifie si 2, 3, 5 ou 7 divise le nombre.',
    'num.primes.hint.try': 'Essaie avec {p}.',
    'num.primes.hint.only': 'Trouves-tu un diviseur de {n} autre que 1 et {n} ?',
    'num.primes.hint.one': 'Combien de diviseurs 1 a-t-il ?',
    'num.primes.hint.two': 'Un nombre premier a exactement deux diviseurs différents.',
    'num.primes.hint.three': 'Être impair ne suffit pas. Teste aussi 3 et 7.',
    'num.primes.hint.chart':
      'Sur le tableau des nombres jusqu’à 100, barre les multiples de 2, 3, 5 et 7.',
    'num.primes.feedback.odd': '{m} est impair, mais ce n’est pas un nombre premier : {eq}.',
    'num.primes.feedback.one': '1 n’est pas un nombre premier, car 1 n’a qu’un seul diviseur.',

    'num.prime-factors.prompt.choice': 'Quelle est la décomposition en facteurs premiers de {n} ?',
    'num.prime-factors.prompt.tree':
      'Il manque un nombre dans l’arbre de facteurs de {n}. Quel nombre va dans la case avec le point d’interrogation ?',
    'num.prime-factors.prompt.exponent':
      'Combien de fois le facteur premier {p} apparaît-il dans la décomposition de {n} ?',
    'num.prime-factors.prompt.gcd': 'On a {fa} et {fb}. Trouve le PGDC de {a} et de {b}.',
    'num.prime-factors.prompt.gcd.spoken':
      'On a {fa} et {fb}. Trouve le plus grand diviseur commun de {a} et de {b}.',
    'num.prime-factors.prompt.lcm': 'On a {fa} et {fb}. Trouve le PPMC de {a} et de {b}.',
    'num.prime-factors.prompt.lcm.spoken':
      'On a {fa} et {fb}. Trouve le plus petit multiple commun de {a} et de {b}.',
    'num.prime-factors.step.tree':
      'Décompose {n} en deux facteurs, puis continue jusqu’à ce qu’il ne reste que des nombres premiers.',
    'num.prime-factors.step.collect': 'Les bouts de l’arbre sont les facteurs premiers : {eq}.',
    'num.prime-factors.step.power': 'Les facteurs premiers répétés s’écrivent en puissance : {eq}.',
    'num.prime-factors.step.multiply': 'Sous la case se trouvent ses deux facteurs : {eq}.',
    'num.prime-factors.step.divide':
      'La case fois le nombre à côté donne le nombre au-dessus. Calcule donc {eq}.',
    'num.prime-factors.step.tree-done':
      'Dans la case va {x}. Tous les bouts sont des nombres premiers : {eq}.',
    'num.prime-factors.step.ladder':
      '{rest, plural, =1 {Divise par {p} tant que c’est possible : {list}. Il reste 1.} other {Divise par {p} tant que c’est possible : {list}. {rest} n’est plus divisible par {p}.}}',
    'num.prime-factors.step.count': '{p} apparaît {k} fois : {eq}.',
    'num.prime-factors.step.shared':
      'Prends les facteurs premiers communs aux deux nombres, chacun avec le plus petit exposant : {eq}.',
    'num.prime-factors.step.all':
      'Prends chaque facteur premier qui apparaît, avec le plus grand exposant : {eq}.',
    'num.prime-factors.hint.leaves': 'Tous les facteurs doivent être des nombres premiers.',
    'num.prime-factors.hint.multiply': 'Vérifie en multipliant : le produit donne-t-il {n} ?',
    'num.prime-factors.hint.tree':
      'Chaque nombre de l’arbre est le produit des deux nombres en dessous.',
    'num.prime-factors.hint.below': 'Multiplie les deux nombres sous la case.',
    'num.prime-factors.hint.above': 'Divise le nombre au-dessus de la case par le nombre à côté.',
    'num.prime-factors.hint.ladder': 'Divise par {p} tant que cela tombe juste.',
    'num.prime-factors.hint.count': 'Compte combien de fois tu as pu diviser par {p}.',
    'num.prime-factors.hint.gcd':
      'Prends seulement les facteurs premiers présents dans les deux décompositions.',
    'num.prime-factors.hint.lcm':
      'Prends chaque facteur premier qui apparaît, autant de fois que dans la décomposition qui en a le plus.',
    'num.prime-factors.feedback.composite':
      '{c} n’est pas un nombre premier : {eq}. Continue jusqu’à ce que tous les facteurs soient premiers.',
    'num.prime-factors.feedback.lost':
      'Vérifie en multipliant : {eq}, pas {n}. Un facteur premier apparaît plusieurs fois.',
    'num.prime-factors.feedback.one':
      '1 n’est pas un nombre premier et n’a pas sa place dans la décomposition.',
    'num.prime-factors.feedback.swapped':
      'Vérifie en multipliant : {eq}, pas {n}. En bas le facteur premier, en haut le nombre de fois qu’il apparaît.',
  }),

  'it-CH': {
    'num.multiples-divisors.yes': 'Sì',
    'num.multiples-divisors.no': 'No',
    'num.multiples-divisors.read-factor': '{n} è {a} per quanto?',

    'num.multiples.prompt.next': 'La successione di {n} va così: {row}. Qual è il numero seguente?',
    'num.multiples.prompt.which': 'Quale numero è un multiplo di {n}?',
    'num.multiples.prompt.largest': 'Qual è il multiplo più grande di {n} che non supera {limit}?',
    'num.multiples.prompt.common': 'Quale numero è un multiplo di {a} e anche di {b}?',
    'num.multiples.step.row': 'Nella successione di {n} ogni numero aumenta di {n}.',
    'num.multiples.step.next': 'Il numero seguente: {eq}.',
    'num.multiples.step.rule':
      'Un multiplo di {n} si trova nella successione di {n}: si può dividere per {n} senza resto.',
    'num.multiples.step.divisor':
      '{d} è più piccolo di {n}: {d} è un divisore di {n}, non un multiplo.',
    'num.multiples.step.is': '{eq}, quindi {m} è un multiplo di {n}.',
    'num.multiples.step.times': '{fits} non supera {limit}, ma {over} è già troppo grande.',
    'num.multiples.step.largest': 'Il multiplo più grande di {n} fino a {limit} è {m}.',
    'num.multiples.step.common-rule':
      'Un multiplo comune si trova nella successione di {a} e in quella di {b}.',
    'num.multiples.step.common': '{ea} e {eb}: {m} è un multiplo comune.',
    'num.multiples.hint.step': 'Nella successione ogni numero aumenta di {n}.',
    'num.multiples.hint.add': 'Calcola {expr}.',
    'num.multiples.hint.which': 'Dividi ogni numero per {n}. Dove non resta niente?',
    'num.multiples.hint.row': 'La successione di {n} comincia così: {row}…',
    'num.multiples.hint.largest': 'Quante volte sta {n} in {limit}?',
    'num.multiples.hint.fits':
      'Vai avanti nella successione di {n} finché superi {limit}. Prendi il numero prima.',
    'num.multiples.feedback.divisor':
      '{d} è un divisore di {n}, non un multiplo. I multipli di {n} sono {row} e così via.',

    'num.divisors.prompt.pair': 'Completa la coppia di divisori: {task}',
    'num.divisors.prompt.which': 'Quale numero è un divisore di {n}?',
    'num.divisors.prompt.count': 'Quanti divisori ha {n}? Conta anche 1 e {n}.',
    'num.divisors.prompt.largest': 'Qual è il divisore più grande di {n} che è più piccolo di {n}?',
    'num.divisors.step.fact': 'Cerca nella tabellina del {a}: {eq}.',
    'num.divisors.step.pair': '{eq}: {a} e {b} sono una coppia di divisori di {n}.',
    'num.divisors.step.multiple':
      '{m} è più grande di {n}: {m} è un multiplo di {n}, non un divisore.',
    'num.divisors.step.is': '{eq} senza resto: {d} è un divisore di {n}.',
    'num.divisors.step.pairs':
      'Cerca le coppie di divisori a partire da 1, finché si incontrano: {pairs}.',
    'num.divisors.step.square': '{eq}: {r} fa coppia con sé stesso e conta una volta sola.',
    'num.divisors.step.list': 'I divisori di {n} sono {list}. Sono {k} divisori.',
    'num.divisors.step.smallest': 'Il divisore più piccolo di {n} oltre a 1 è {p}: {eq}.',
    'num.divisors.step.largest':
      '{p} e {q} sono una coppia di divisori. Al divisore più piccolo corrisponde il più grande: {q}.',
    'num.divisors.hint.pair': 'Per quale numero devi moltiplicare {a} per ottenere {n}?',
    'num.divisors.hint.divide': 'Calcola {expr}.',
    'num.divisors.hint.which': 'Dividi {n} per ogni numero. Dove non resta niente?',
    'num.divisors.hint.size': 'Un divisore di {n} non è mai più grande di {n}.',
    'num.divisors.hint.pairs':
      'Cerca le coppie: 1 per {n}, 2 per …, 3 per … Fermati quando le coppie si incontrano.',
    'num.divisors.hint.both': 'In ogni coppia conta tutti e due i numeri.',
    'num.divisors.hint.smallest': 'Cerca il divisore più piccolo di {n} che è maggiore di 1.',
    'num.divisors.hint.partner': 'Il compagno del divisore più piccolo è il divisore più grande.',
    'num.divisors.feedback.multiple':
      '{m} è un multiplo di {n}, non un divisore. Un divisore di {n} è al massimo {n}.',
    'num.divisors.feedback.half':
      'In ogni coppia contano tutti e due i numeri. Con {d} va anche {partner}: {eq}.',

    'num.divisibility.prompt.yesno': '{n} è divisibile per {d}?',
    'num.divisibility.prompt.pick': 'Quale numero è divisibile per {d}?',
    'num.divisibility.step.rule': rules({
      2: 'Divisibile per 2: l’ultima cifra è pari (0, 2, 4, 6 o 8).',
      5: 'Divisibile per 5: l’ultima cifra è 0 o 5.',
      10: 'Divisibile per 10: l’ultima cifra è 0.',
      100: 'Divisibile per 100: le ultime due cifre sono 00.',
      1000: 'Divisibile per 1000: le ultime tre cifre sono 000.',
      4: 'Divisibile per 4: il numero formato dalle ultime due cifre è divisibile per 4.',
      25: 'Divisibile per 25: le ultime due cifre sono 00, 25, 50 o 75.',
      50: 'Divisibile per 50: le ultime due cifre sono 00 o 50.',
      8: 'Divisibile per 8: il numero formato dalle ultime tre cifre è divisibile per 8.',
      3: 'Divisibile per 3: la somma delle cifre è divisibile per 3.',
      9: 'Divisibile per 9: la somma delle cifre è divisibile per 9.',
      6: 'Divisibile per 6: il numero è divisibile per 2 e per 3.',
    }),
    'num.divisibility.step.end':
      '{k, plural, one {L’ultima cifra di {n} è {end}.} =2 {Le ultime due cifre di {n} sono {end}.} other {Le ultime tre cifre di {n} sono {end}.}}',
    'num.divisibility.step.sum': 'La somma delle cifre di {n}: {sum}.',
    'num.divisibility.step.part':
      '{yes, select, yes {{x} è divisibile per {d}.} other {{x} non è divisibile per {d}.}}',
    'num.divisibility.step.verdict':
      '{yes, select, yes {Quindi {n} è divisibile per {d}.} other {Quindi {n} non è divisibile per {d}.}}',
    'num.divisibility.step.only': 'Solo {m} rispetta il criterio: {m} è divisibile per {d}.',
    'num.divisibility.feedback.last-digit':
      'Per {d} l’ultima cifra non basta: {ex} finisce con {d}, ma non è divisibile per {d}. Calcola la somma delle cifre.',

    'num.primes.prompt.yesno': '{n} è un numero primo?',
    'num.primes.prompt.pick':
      '{want, select, prime {Quale numero è un numero primo?} other {Quale numero non è un numero primo?}}',
    'num.primes.prompt.factor': '{n} non è un numero primo. Completa: {task}',
    'num.primes.prompt.count': 'Quanti numeri primi ci sono da {from} a {to}?',
    'num.primes.step.one':
      '1 ha un solo divisore: 1. Un numero primo ha esattamente due divisori. Quindi 1 non è un numero primo.',
    'num.primes.step.test':
      '{k, plural, one {Verifica se {list} divide {n}.} other {Verifica se uno dei numeri {list} divide {n}.}}',
    'num.primes.step.none':
      'Nessuno divide {n}. Non serve provare oltre, perché {sq} è già più grande di {n}.',
    'num.primes.step.is-prime': '{n} ha solo i divisori 1 e {n}: {n} è un numero primo.',
    'num.primes.step.divisible': '{n} è divisibile per {p}: {eq}.',
    'num.primes.step.not-prime':
      '{n} ha più di due divisori, per esempio 1, {p} e {n}: {n} non è un numero primo.',
    'num.primes.step.others': 'Gli altri numeri si possono scomporre: {list}.',
    'num.primes.step.others-prime': 'Gli altri numeri sono numeri primi: {list}.',
    'num.primes.step.divide': 'Calcola {eq}.',
    'num.primes.step.factor-result': '{eq}, quindi {n} non è un numero primo.',
    'num.primes.step.sieve':
      'Cancella 1 e tutti i multipli di 2, 3, 5 e 7, ma non 2, 3, 5 e 7 stessi. Restano i numeri primi.',
    'num.primes.step.range':
      'I numeri primi da {from} a {to}: {list}. {k, plural, one {È # numero primo.} other {Sono # numeri primi.}}',
    'num.primes.hint.test': 'Verifica se 2, 3, 5 o 7 divide il numero.',
    'num.primes.hint.try': 'Prova con {p}.',
    'num.primes.hint.only': 'Trovi un divisore di {n} diverso da 1 e da {n}?',
    'num.primes.hint.one': 'Quanti divisori ha 1?',
    'num.primes.hint.two': 'Un numero primo ha esattamente due divisori diversi.',
    'num.primes.hint.three': 'Essere dispari non basta. Prova anche 3 e 7.',
    'num.primes.hint.chart': 'Sulla tabella del cento cancella i multipli di 2, 3, 5 e 7.',
    'num.primes.feedback.odd': '{m} è dispari, ma non è un numero primo: {eq}.',
    'num.primes.feedback.one': '1 non è un numero primo, perché 1 ha un solo divisore.',

    'num.prime-factors.prompt.choice': 'Qual è la scomposizione in fattori primi di {n}?',
    'num.prime-factors.prompt.tree':
      'Nell’albero dei fattori di {n} manca un numero. Quale numero va nella casella con il punto di domanda?',
    'num.prime-factors.prompt.exponent':
      'Quante volte compare il fattore primo {p} nella scomposizione di {n}?',
    'num.prime-factors.prompt.gcd': 'Sai che {fa} e {fb}. Trova il MCD di {a} e {b}.',
    'num.prime-factors.prompt.gcd.spoken':
      'Sai che {fa} e {fb}. Trova il massimo comune divisore di {a} e {b}.',
    'num.prime-factors.prompt.lcm': 'Sai che {fa} e {fb}. Trova il mcm di {a} e {b}.',
    'num.prime-factors.prompt.lcm.spoken':
      'Sai che {fa} e {fb}. Trova il minimo comune multiplo di {a} e {b}.',
    'num.prime-factors.step.tree':
      'Scomponi {n} in due fattori e continua finché restano solo numeri primi.',
    'num.prime-factors.step.collect': 'Le estremità dell’albero sono i fattori primi: {eq}.',
    'num.prime-factors.step.power': 'I fattori primi ripetuti si scrivono come potenza: {eq}.',
    'num.prime-factors.step.multiply': 'Sotto la casella ci sono i suoi due fattori: {eq}.',
    'num.prime-factors.step.divide':
      'La casella per il numero accanto dà il numero sopra. Calcola quindi {eq}.',
    'num.prime-factors.step.tree-done':
      'Nella casella va {x}. Tutte le estremità sono numeri primi: {eq}.',
    'num.prime-factors.step.ladder':
      '{rest, plural, =1 {Dividi per {p} finché è possibile: {list}. Resta 1.} other {Dividi per {p} finché è possibile: {list}. {rest} non è più divisibile per {p}.}}',
    'num.prime-factors.step.count': '{p} compare {k} volte: {eq}.',
    'num.prime-factors.step.shared':
      'Prendi i fattori primi comuni ai due numeri, ognuno con l’esponente più piccolo: {eq}.',
    'num.prime-factors.step.all':
      'Prendi ogni fattore primo che compare, con l’esponente più grande: {eq}.',
    'num.prime-factors.hint.leaves': 'Tutti i fattori devono essere numeri primi.',
    'num.prime-factors.hint.multiply': 'Fai la prova moltiplicando: il prodotto dà {n}?',
    'num.prime-factors.hint.tree': 'Ogni numero dell’albero è il prodotto dei due numeri sotto.',
    'num.prime-factors.hint.below': 'Moltiplica i due numeri sotto la casella.',
    'num.prime-factors.hint.above': 'Dividi il numero sopra la casella per il numero accanto.',
    'num.prime-factors.hint.ladder': 'Dividi per {p} finché la divisione è senza resto.',
    'num.prime-factors.hint.count': 'Conta quante volte hai potuto dividere per {p}.',
    'num.prime-factors.hint.gcd':
      'Prendi solo i fattori primi presenti in tutte e due le scomposizioni.',
    'num.prime-factors.hint.lcm':
      'Prendi ogni fattore primo che compare, tante volte quante nella scomposizione che ne ha di più.',
    'num.prime-factors.feedback.composite':
      '{c} non è un numero primo: {eq}. Continua finché tutti i fattori sono primi.',
    'num.prime-factors.feedback.lost':
      'Fai la prova moltiplicando: {eq}, non {n}. Un fattore primo compare più volte.',
    'num.prime-factors.feedback.one': '1 non è un numero primo e non va nella scomposizione.',
    'num.prime-factors.feedback.swapped':
      'Fai la prova moltiplicando: {eq}, non {n}. In basso il fattore primo, in alto quante volte compare.',
  },

  en: {
    'num.multiples-divisors.yes': 'Yes',
    'num.multiples-divisors.no': 'No',
    'num.multiples-divisors.read-factor': '{n} is {a} times what?',

    'num.multiples.prompt.next': 'The row of {n} goes like this: {row}. Which number comes next?',
    'num.multiples.prompt.which': 'Which number is a multiple of {n}?',
    'num.multiples.prompt.largest': 'What is the largest multiple of {n} that is at most {limit}?',
    'num.multiples.prompt.common': 'Which number is a multiple of {a} and also of {b}?',
    'num.multiples.step.row': 'In the row of {n}, each number is {n} more than the one before.',
    'num.multiples.step.next': 'The next number: {eq}.',
    'num.multiples.step.rule':
      'A multiple of {n} is in the row of {n}: it can be divided by {n} with no remainder.',
    'num.multiples.step.divisor':
      '{d} is smaller than {n}: {d} is a divisor of {n}, not a multiple.',
    'num.multiples.step.is': '{eq}, so {m} is a multiple of {n}.',
    'num.multiples.step.times': '{fits} is at most {limit}, but {over} is already too large.',
    'num.multiples.step.largest': 'The largest multiple of {n} up to {limit} is {m}.',
    'num.multiples.step.common-rule':
      'A common multiple is in the row of {a} and in the row of {b}.',
    'num.multiples.step.common': '{ea} and {eb}: {m} is a common multiple.',
    'num.multiples.hint.step': 'In the row, each number is {n} more than the one before.',
    'num.multiples.hint.add': 'Work out {expr}.',
    'num.multiples.hint.which': 'Divide each number by {n}. Where is there no remainder?',
    'num.multiples.hint.row': 'The row of {n} starts like this: {row} …',
    'num.multiples.hint.largest': 'How many times does {n} fit into {limit}?',
    'num.multiples.hint.fits':
      'Go along the row of {n} until you pass {limit}. Take the number before.',
    'num.multiples.feedback.divisor':
      '{d} is a divisor of {n}, not a multiple. The multiples of {n} are {row} and so on.',

    'num.divisors.prompt.pair': 'Complete the divisor pair: {task}',
    'num.divisors.prompt.which': 'Which number is a divisor of {n}?',
    'num.divisors.prompt.count': 'How many divisors does {n} have? Count 1 and {n} too.',
    'num.divisors.prompt.largest': 'What is the largest divisor of {n} that is smaller than {n}?',
    'num.divisors.step.fact': 'Look in the times table of {a}: {eq}.',
    'num.divisors.step.pair': '{eq}: {a} and {b} are a divisor pair of {n}.',
    'num.divisors.step.multiple':
      '{m} is larger than {n}: {m} is a multiple of {n}, not a divisor.',
    'num.divisors.step.is': '{eq} with no remainder: {d} is a divisor of {n}.',
    'num.divisors.step.pairs': 'Find the divisor pairs from 1 upwards until they meet: {pairs}.',
    'num.divisors.step.square': '{eq}: {r} pairs with itself and counts only once.',
    'num.divisors.step.list': 'The divisors of {n} are {list}. That makes {k} divisors.',
    'num.divisors.step.smallest': 'The smallest divisor of {n} apart from 1 is {p}: {eq}.',
    'num.divisors.step.largest':
      '{p} and {q} are a divisor pair. The smallest divisor goes with the largest: {q}.',
    'num.divisors.hint.pair': 'What do you multiply {a} by to get {n}?',
    'num.divisors.hint.divide': 'Work out {expr}.',
    'num.divisors.hint.which': 'Divide {n} by each number. Where is there no remainder?',
    'num.divisors.hint.size': 'A divisor of {n} is never larger than {n}.',
    'num.divisors.hint.pairs':
      'Look for pairs: 1 times {n}, 2 times …, 3 times … Stop when the pairs meet.',
    'num.divisors.hint.both': 'Count both numbers of each pair.',
    'num.divisors.hint.smallest': 'Find the smallest divisor of {n} that is larger than 1.',
    'num.divisors.hint.partner': 'The partner of the smallest divisor is the largest divisor.',
    'num.divisors.feedback.multiple':
      '{m} is a multiple of {n}, not a divisor. A divisor of {n} is at most {n}.',
    'num.divisors.feedback.half':
      'Both numbers of each pair count. {d} goes together with {partner}: {eq}.',

    'num.divisibility.prompt.yesno': 'Is {n} divisible by {d}?',
    'num.divisibility.prompt.pick': 'Which number is divisible by {d}?',
    'num.divisibility.step.rule': rules({
      2: 'Divisible by 2: the last digit is even (0, 2, 4, 6 or 8).',
      5: 'Divisible by 5: the last digit is 0 or 5.',
      10: 'Divisible by 10: the last digit is 0.',
      100: 'Divisible by 100: the last two digits are 00.',
      1000: 'Divisible by 1000: the last three digits are 000.',
      4: 'Divisible by 4: the number made by the last two digits is divisible by 4.',
      25: 'Divisible by 25: the last two digits are 00, 25, 50 or 75.',
      50: 'Divisible by 50: the last two digits are 00 or 50.',
      8: 'Divisible by 8: the number made by the last three digits is divisible by 8.',
      3: 'Divisible by 3: the digit sum is divisible by 3.',
      9: 'Divisible by 9: the digit sum is divisible by 9.',
      6: 'Divisible by 6: the number is divisible by 2 and by 3.',
    }),
    'num.divisibility.step.end':
      '{k, plural, one {The last digit of {n} is {end}.} =2 {The last two digits of {n} are {end}.} other {The last three digits of {n} are {end}.}}',
    'num.divisibility.step.sum': 'The digit sum of {n}: {sum}.',
    'num.divisibility.step.part':
      '{yes, select, yes {{x} is divisible by {d}.} other {{x} is not divisible by {d}.}}',
    'num.divisibility.step.verdict':
      '{yes, select, yes {So {n} is divisible by {d}.} other {So {n} is not divisible by {d}.}}',
    'num.divisibility.step.only': 'Only {m} follows the rule: {m} is divisible by {d}.',
    'num.divisibility.feedback.last-digit':
      'For {d} the last digit does not help: {ex} ends in {d} but is not divisible by {d}. Work out the digit sum.',

    'num.primes.prompt.yesno': 'Is {n} a prime number?',
    'num.primes.prompt.pick':
      '{want, select, prime {Which number is a prime number?} other {Which number is not a prime number?}}',
    'num.primes.prompt.factor': '{n} is not a prime number. Complete: {task}',
    'num.primes.prompt.count': 'How many prime numbers are there from {from} to {to}?',
    'num.primes.step.one':
      '1 has only one divisor, 1 itself. A prime number has exactly two divisors. So 1 is not a prime number.',
    'num.primes.step.test':
      '{k, plural, one {Check whether {list} divides {n}.} other {Check whether one of {list} divides {n}.}}',
    'num.primes.step.none':
      'None of them divides {n}. You need not test further, because {sq} is already larger than {n}.',
    'num.primes.step.is-prime': '{n} has only the divisors 1 and {n}: {n} is a prime number.',
    'num.primes.step.divisible': '{n} is divisible by {p}: {eq}.',
    'num.primes.step.not-prime':
      '{n} has more than two divisors, for example 1, {p} and {n}: {n} is not a prime number.',
    'num.primes.step.others': 'The other numbers can be split: {list}.',
    'num.primes.step.others-prime': 'The other numbers are prime numbers: {list}.',
    'num.primes.step.divide': 'Work out {eq}.',
    'num.primes.step.factor-result': '{eq}, so {n} is not a prime number.',
    'num.primes.step.sieve':
      'Cross out 1 and all multiples of 2, 3, 5 and 7, but not 2, 3, 5 and 7 themselves. The prime numbers are left.',
    'num.primes.step.range':
      'The prime numbers from {from} to {to}: {list}. {k, plural, one {That is # prime number.} other {That makes # prime numbers.}}',
    'num.primes.hint.test': 'Check whether 2, 3, 5 or 7 divides the number.',
    'num.primes.hint.try': 'Try {p}.',
    'num.primes.hint.only': 'Can you find a divisor of {n} other than 1 and {n}?',
    'num.primes.hint.one': 'How many divisors does 1 have?',
    'num.primes.hint.two': 'A prime number has exactly two different divisors.',
    'num.primes.hint.three': 'Odd is not enough. Test 3 and 7 too.',
    'num.primes.hint.chart': 'On the hundred chart, cross out the multiples of 2, 3, 5 and 7.',
    'num.primes.feedback.odd': '{m} is odd, but it is not a prime number: {eq}.',
    'num.primes.feedback.one': '1 is not a prime number, because 1 has only one divisor.',

    'num.prime-factors.prompt.choice': 'Which is the prime factorisation of {n}?',
    'num.prime-factors.prompt.tree':
      'A number is missing in the factor tree of {n}. Which number goes in the box with the question mark?',
    'num.prime-factors.prompt.exponent':
      'How many times does the prime factor {p} appear in the prime factorisation of {n}?',
    'num.prime-factors.prompt.gcd':
      'We know {fa} and {fb}. Find the greatest common divisor of {a} and {b}.',
    'num.prime-factors.prompt.gcd.spoken':
      'We know {fa} and {fb}. Find the greatest common divisor of {a} and {b}.',
    'num.prime-factors.prompt.lcm':
      'We know {fa} and {fb}. Find the least common multiple of {a} and {b}.',
    'num.prime-factors.prompt.lcm.spoken':
      'We know {fa} and {fb}. Find the least common multiple of {a} and {b}.',
    'num.prime-factors.step.tree':
      'Split {n} into two factors and keep splitting until only prime numbers are left.',
    'num.prime-factors.step.collect': 'The ends of the tree are the prime factors: {eq}.',
    'num.prime-factors.step.power': 'Repeated prime factors are written as a power: {eq}.',
    'num.prime-factors.step.multiply': 'Below the box are its two factors: {eq}.',
    'num.prime-factors.step.divide':
      'The box times the number next to it gives the number above. So work out {eq}.',
    'num.prime-factors.step.tree-done':
      '{x} goes in the box. All the ends are prime numbers: {eq}.',
    'num.prime-factors.step.ladder':
      '{rest, plural, =1 {Divide by {p} as long as you can: {list}. 1 is left.} other {Divide by {p} as long as you can: {list}. {rest} is no longer divisible by {p}.}}',
    'num.prime-factors.step.count': '{p} appears {k} times: {eq}.',
    'num.prime-factors.step.shared':
      'Take the prime factors both numbers have, each with the smaller exponent: {eq}.',
    'num.prime-factors.step.all':
      'Take every prime factor that appears, with the larger exponent: {eq}.',
    'num.prime-factors.hint.leaves': 'All the factors must be prime numbers.',
    'num.prime-factors.hint.multiply': 'Check by multiplying: does the product give {n}?',
    'num.prime-factors.hint.tree':
      'Each number in the tree is the product of the two numbers below it.',
    'num.prime-factors.hint.below': 'Multiply the two numbers below the box.',
    'num.prime-factors.hint.above': 'Divide the number above the box by the number next to it.',
    'num.prime-factors.hint.ladder': 'Divide by {p} as long as there is no remainder.',
    'num.prime-factors.hint.count': 'Count how many times you could divide by {p}.',
    'num.prime-factors.hint.gcd': 'Take only the prime factors that appear in both factorisations.',
    'num.prime-factors.hint.lcm':
      'Take every prime factor that appears, as often as in the factorisation that has it most often.',
    'num.prime-factors.feedback.composite':
      '{c} is not a prime number: {eq}. Keep splitting until all factors are prime.',
    'num.prime-factors.feedback.lost':
      'Check by multiplying: {eq}, not {n}. A prime factor appears more than once.',
    'num.prime-factors.feedback.one':
      '1 is not a prime number and does not belong in the factorisation.',
    'num.prime-factors.feedback.swapped':
      'Check by multiplying: {eq}, not {n}. The prime factor goes below, how often it appears goes above.',
  },

  rm: {
    'num.multiples-divisors.yes': 'Gea',
    'num.multiples-divisors.no': 'Na',
    'num.multiples-divisors.read-factor': '{n} è {a} giada quant?',

    'num.multiples.prompt.next': 'La retscha da {n} va uschia: {row}. Tge dumber vegn sco proxim?',
    'num.multiples.prompt.which': 'Tge dumber è in multipel da {n}?',
    'num.multiples.prompt.largest': 'Tge è il pli grond multipel da {n} che è maximalmain {limit}?',
    'num.multiples.prompt.common': 'Tge dumber è in multipel da {a} ed era da {b}?',
    'num.multiples.step.row': 'En la retscha da {n} vegn mintga dumber {n} pli grond.',
    'num.multiples.step.next': 'Il proxim dumber: {eq}.',
    'num.multiples.step.rule':
      'In multipel da {n} è en la retscha da {n}: el sa laschar divider tras {n} senza rest.',
    'num.multiples.step.divisor':
      '{d} è pli pitschen che {n}: {d} è in divisur da {n}, betg in multipel.',
    'num.multiples.step.is': '{eq}, pia è {m} in multipel da {n}.',
    'num.multiples.step.times': '{fits} è maximalmain {limit}, ma {over} è gia memia grond.',
    'num.multiples.step.largest': 'Il pli grond multipel da {n} fin {limit} è {m}.',
    'num.multiples.step.common-rule':
      'In multipel cuminaivel è en la retscha da {a} ed en la retscha da {b}.',
    'num.multiples.step.common': '{ea} e {eb}: {m} è in multipel cuminaivel.',
    'num.multiples.hint.step': 'En la retscha vegn mintga dumber {n} pli grond.',
    'num.multiples.hint.add': 'Quinta {expr}.',
    'num.multiples.hint.which': 'Dividescha mintga dumber tras {n}. Nua na resta nagut?',
    'num.multiples.hint.row': 'La retscha da {n} cumenza uschia: {row} …',
    'num.multiples.hint.largest': 'Quantas giadas fa {n} en {limit}?',
    'num.multiples.hint.fits':
      'Va vinavant en la retscha da {n} fin che ti es sur {limit}. Prenda il dumber avant.',
    'num.multiples.feedback.divisor':
      '{d} è in divisur da {n}, betg in multipel. Ils multipels da {n} èn {row} e uschia vinavant.',

    'num.divisors.prompt.pair': 'Cumpletescha il pèr da divisurs: {task}',
    'num.divisors.prompt.which': 'Tge dumber è in divisur da {n}?',
    'num.divisors.prompt.count': 'Quants divisurs ha {n}? Dumbra era 1 e {n}.',
    'num.divisors.prompt.largest': 'Tge è il pli grond divisur da {n} che è pli pitschen che {n}?',
    'num.divisors.step.fact': 'Tschertga en la retscha da {a}: {eq}.',
    'num.divisors.step.pair': '{eq}: {a} e {b} èn in pèr da divisurs da {n}.',
    'num.divisors.step.multiple':
      '{m} è pli grond che {n}: {m} è in multipel da {n}, betg in divisur.',
    'num.divisors.step.is': '{eq} senza rest: {d} è in divisur da {n}.',
    'num.divisors.step.pairs':
      'Tschertga ils pèrs da divisurs a partir da 1, fin ch’els s’entaupan: {pairs}.',
    'num.divisors.step.square': '{eq}: {r} furma in pèr cun sasez e dumbra mo ina giada.',
    'num.divisors.step.list': 'Ils divisurs da {n} èn {list}. Quai èn {k} divisurs.',
    'num.divisors.step.smallest': 'Il pli pitschen divisur da {n} ultra 1 è {p}: {eq}.',
    'num.divisors.step.largest':
      '{p} e {q} èn in pèr da divisurs. Tar il pli pitschen divisur tutga il pli grond: {q}.',
    'num.divisors.hint.pair': 'Cun tge dumber stos ti multiplitgar {a} per survegnir {n}?',
    'num.divisors.hint.divide': 'Quinta {expr}.',
    'num.divisors.hint.which': 'Dividescha {n} tras mintga dumber. Nua na resta nagut?',
    'num.divisors.hint.size': 'In divisur da {n} n’è mai pli grond che {n}.',
    'num.divisors.hint.pairs':
      'Tschertga pèrs: 1 giada {n}, 2 giadas …, 3 giadas … Chala, cur ch’ils pèrs s’entaupan.',
    'num.divisors.hint.both': 'Dumbra tar mintga pèr omadus dumbers.',
    'num.divisors.hint.smallest': 'Tschertga il pli pitschen divisur da {n} che è pli grond che 1.',
    'num.divisors.hint.partner': 'Il partenari dal pli pitschen divisur è il pli grond divisur.',
    'num.divisors.feedback.multiple':
      '{m} è in multipel da {n}, betg in divisur. In divisur da {n} è maximalmain {n}.',
    'num.divisors.feedback.half':
      'Tar mintga pèr dumbran omadus dumbers. Tar {d} tutga era {partner}: {eq}.',

    'num.divisibility.prompt.yesno': 'È {n} divisibel tras {d}?',
    'num.divisibility.prompt.pick': 'Tge dumber è divisibel tras {d}?',
    'num.divisibility.step.rule': rules({
      2: 'Divisibel tras 2: l’ultima cifra è pèra (0, 2, 4, 6 u 8).',
      5: 'Divisibel tras 5: l’ultima cifra è 0 u 5.',
      10: 'Divisibel tras 10: l’ultima cifra è 0.',
      100: 'Divisibel tras 100: las ultimas duas cifras èn 00.',
      1000: 'Divisibel tras 1000: las ultimas trais cifras èn 000.',
      4: 'Divisibel tras 4: il dumber da las ultimas duas cifras è divisibel tras 4.',
      25: 'Divisibel tras 25: las ultimas duas cifras èn 00, 25, 50 u 75.',
      50: 'Divisibel tras 50: las ultimas duas cifras èn 00 u 50.',
      8: 'Divisibel tras 8: il dumber da las ultimas trais cifras è divisibel tras 8.',
      3: 'Divisibel tras 3: la summa da las cifras è divisibla tras 3.',
      9: 'Divisibel tras 9: la summa da las cifras è divisibla tras 9.',
      6: 'Divisibel tras 6: il dumber è divisibel tras 2 e tras 3.',
    }),
    'num.divisibility.step.end':
      '{k, plural, one {L’ultima cifra da {n} è {end}.} =2 {Las ultimas duas cifras da {n} èn {end}.} other {Las ultimas trais cifras da {n} èn {end}.}}',
    'num.divisibility.step.sum': 'La summa da las cifras da {n}: {sum}.',
    'num.divisibility.step.part':
      '{yes, select, yes {{x} è divisibel tras {d}.} other {{x} n’è betg divisibel tras {d}.}}',
    'num.divisibility.step.verdict':
      '{yes, select, yes {Pia è {n} divisibel tras {d}.} other {Pia n’è {n} betg divisibel tras {d}.}}',
    'num.divisibility.step.only': 'Mo {m} ademplescha la regla: {m} è divisibel tras {d}.',
    'num.divisibility.feedback.last-digit':
      'Tar {d} na gida l’ultima cifra betg: {ex} finescha cun {d}, ma n’è betg divisibel tras {d}. Fa la summa da las cifras.',

    'num.primes.prompt.yesno': 'È {n} in dumber primar?',
    'num.primes.prompt.pick':
      '{want, select, prime {Tge dumber è in dumber primar?} other {Tge dumber n’è betg in dumber primar?}}',
    'num.primes.prompt.factor': '{n} n’è betg in dumber primar. Cumpletescha: {task}',
    'num.primes.prompt.count': 'Quants dumbers primars datti da {from} fin {to}?',
    'num.primes.step.one':
      '1 ha mo in divisur, numnadamain 1. In dumber primar ha exactamain dus divisurs. Pia n’è 1 betg in dumber primar.',
    'num.primes.step.test':
      '{k, plural, one {Controllescha, sche {list} dividia {n}.} other {Controllescha, sch’in dals dumbers {list} dividia {n}.}}',
    'num.primes.step.none':
      'Nagin da quels na dividia {n}. Ti na stos betg controllar vinavant, perquai che {sq} è gia pli grond che {n}.',
    'num.primes.step.is-prime': '{n} ha mo ils divisurs 1 e {n}: {n} è in dumber primar.',
    'num.primes.step.divisible': '{n} è divisibel tras {p}: {eq}.',
    'num.primes.step.not-prime':
      '{n} ha dapli che dus divisurs, per exempel 1, {p} e {n}: {n} n’è betg in dumber primar.',
    'num.primes.step.others': 'Ils auters dumbers sa laschan decumponer: {list}.',
    'num.primes.step.others-prime': 'Ils auters dumbers èn dumbers primars: {list}.',
    'num.primes.step.divide': 'Quinta {eq}.',
    'num.primes.step.factor-result': '{eq}, pia n’è {n} betg in dumber primar.',
    'num.primes.step.sieve':
      'Stritga 1 e tut ils multipels da 2, 3, 5 e 7, ma betg 2, 3, 5 e 7 sezs. I restan ils dumbers primars.',
    'num.primes.step.range':
      'Ils dumbers primars da {from} fin {to}: {list}. {k, plural, one {Quai è # dumber primar.} other {Quai èn # dumbers primars.}}',
    'num.primes.hint.test': 'Controllescha, sche 2, 3, 5 u 7 dividia il dumber.',
    'num.primes.hint.try': 'Emprova cun {p}.',
    'num.primes.hint.only': 'Chattas ti in divisur da {n} ultra 1 e {n}?',
    'num.primes.hint.one': 'Quants divisurs ha 1?',
    'num.primes.hint.two': 'In dumber primar ha exactamain dus divisurs differents.',
    'num.primes.hint.three': 'Impar na basta betg. Controllescha era 3 e 7.',
    'num.primes.hint.chart': 'Stritga sin la tabla da tschient ils multipels da 2, 3, 5 e 7.',
    'num.primes.feedback.odd': '{m} è impar, ma betg in dumber primar: {eq}.',
    'num.primes.feedback.one': '1 n’è betg in dumber primar, perquai che 1 ha mo in divisur.',

    'num.prime-factors.prompt.choice': 'Tge è la decumposiziun en facturs primars da {n}?',
    'num.prime-factors.prompt.tree':
      'En la planta da facturs da {n} manca in dumber. Tge dumber tutga en il champ cun il segn da dumonda?',
    'num.prime-factors.prompt.exponent':
      'Quantas giadas cumpara il factur primar {p} en la decumposiziun da {n}?',
    'num.prime-factors.prompt.gcd':
      'I vala {fa} e {fb}. Tschertga il pli grond divisur cuminaivel da {a} e {b}.',
    'num.prime-factors.prompt.gcd.spoken':
      'I vala {fa} e {fb}. Tschertga il pli grond divisur cuminaivel da {a} e {b}.',
    'num.prime-factors.prompt.lcm':
      'I vala {fa} e {fb}. Tschertga il pli pitschen multipel cuminaivel da {a} e {b}.',
    'num.prime-factors.prompt.lcm.spoken':
      'I vala {fa} e {fb}. Tschertga il pli pitschen multipel cuminaivel da {a} e {b}.',
    'num.prime-factors.step.tree':
      'Decumpona {n} en dus facturs e decumpona vinavant, fin ch’i restan mo dumbers primars.',
    'num.prime-factors.step.collect': 'Las fins da la planta èn ils facturs primars: {eq}.',
    'num.prime-factors.step.power': 'Facturs primars repetids scrivas ti sco potenza: {eq}.',
    'num.prime-factors.step.multiply': 'Sut il champ stattan ses dus facturs: {eq}.',
    'num.prime-factors.step.divide':
      'Il champ giada il dumber sper el dat il dumber survart. Quinta pia {eq}.',
    'num.prime-factors.step.tree-done':
      'En il champ tutga {x}. Tut las fins èn dumbers primars: {eq}.',
    'num.prime-factors.step.ladder':
      '{rest, plural, =1 {Dividescha tras {p}, uschè ditg sco pussaivel: {list}. I resta 1.} other {Dividescha tras {p}, uschè ditg sco pussaivel: {list}. {rest} n’è betg pli divisibel tras {p}.}}',
    'num.prime-factors.step.count': '{p} cumpara {k} giadas: {eq}.',
    'num.prime-factors.step.shared':
      'Prenda ils facturs primars che omadus dumbers han, mintgin cun il pli pitschen exponent: {eq}.',
    'num.prime-factors.step.all':
      'Prenda mintga factur primar che cumpara, cun il pli grond exponent: {eq}.',
    'num.prime-factors.hint.leaves': 'Tut ils facturs ston esser dumbers primars.',
    'num.prime-factors.hint.multiply': 'Fa la prova cun multiplitgar: dat il product {n}?',
    'num.prime-factors.hint.tree':
      'Mintga dumber en la planta è il product dals dus dumbers sutvart.',
    'num.prime-factors.hint.below': 'Multiplitgescha ils dus dumbers sut il champ.',
    'num.prime-factors.hint.above': 'Dividescha il dumber sur il champ tras il dumber sper el.',
    'num.prime-factors.hint.ladder': 'Dividescha tras {p}, uschè ditg ch’i va senza rest.',
    'num.prime-factors.hint.count': 'Dumbra quantas giadas che ti has pudì divider tras {p}.',
    'num.prime-factors.hint.gcd':
      'Prenda mo ils facturs primars che cumparan en omaduas decumposiziuns.',
    'num.prime-factors.hint.lcm':
      'Prenda mintga factur primar che cumpara, uschè savens sco en la decumposiziun che al ha il pli savens.',
    'num.prime-factors.feedback.composite':
      '{c} n’è betg in dumber primar: {eq}. Decumpona vinavant, fin che tut ils facturs èn primars.',
    'num.prime-factors.feedback.lost':
      'Fa la prova cun multiplitgar: {eq}, betg {n}. In factur primar cumpara pliras giadas.',
    'num.prime-factors.feedback.one':
      '1 n’è betg in dumber primar e na tutga betg en la decumposiziun.',
    'num.prime-factors.feedback.swapped':
      'Fa la prova cun multiplitgar: {eq}, betg {n}. Sutvart stat il factur primar, survart quantas giadas ch’el cumpara.',
  },
}
