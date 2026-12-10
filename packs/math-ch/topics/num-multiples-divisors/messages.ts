/**
 * Messages of the topic num.multiples-divisors (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'num.lcm.prompt': 'Bestimme das kgV von {a} und {b}.',
    'num.lcm.prompt.spoken': 'Bestimme das kleinste gemeinsame Vielfache von {a} und {b}.',
    'num.lcm.step.multiples': 'Zähle die Vielfachen von {big} auf: {list}.',
    'num.lcm.step.first':
      '{m} ist das erste Vielfache von {big}, das auch durch {small} teilbar ist.',
    'num.lcm.step.result': 'kgV({a}, {b}) = {m}',
    'num.lcm.step.result.spoken': 'Das kleinste gemeinsame Vielfache von {a} und {b} ist {m}.',
    'num.lcm.hint.list': 'Schreibe die Vielfachen der grösseren Zahl auf.',
    'num.lcm.hint.which': 'Welches Vielfache von {big} ist auch durch {small} teilbar?',
    'num.lcm.feedback.product':
      '{p} ist ein gemeinsames Vielfaches, aber nicht das kleinste. Gibt es ein kleineres?',
    'num.lcm.feedback.gave-gcd':
      'Das kgV ist mindestens so gross wie die grössere Zahl. {g} ist ein Teiler, kein Vielfaches.',
    'num.lcm.feedback.gave-gcd.spoken':
      'Das kleinste gemeinsame Vielfache ist mindestens so gross wie die grössere Zahl. {g} ist ein Teiler, kein Vielfaches.',
    'num.lcm.lesson.explain':
      'Die Vielfachen von 4 und von 6 sind zwei Zahlenreihen. Manche Zahlen kommen in beiden vor: 12, 24, 36 … Die kleinste davon heisst kleinstes gemeinsames Vielfaches, kurz kgV.',
    'num.lcm.lesson.explain.spoken':
      'Die Vielfachen von 4 und von 6 sind zwei Zahlenreihen. Manche Zahlen kommen in beiden vor: 12, 24, 36. Die kleinste davon heisst kleinstes gemeinsames Vielfaches.',

    'num.gcd.prompt': 'Bestimme den ggT von {a} und {b}.',
    'num.gcd.prompt.spoken': 'Bestimme den grössten gemeinsamen Teiler von {a} und {b}.',
    'num.gcd.step.divisors': 'Teiler von {small}: {list}.',
    'num.gcd.step.largest': 'Der grösste davon, der auch {big} teilt, ist {g}.',
    'num.gcd.step.result': 'ggT({a}, {b}) = {g}',
    'num.gcd.step.result.spoken': 'Der grösste gemeinsame Teiler von {a} und {b} ist {g}.',
    'num.gcd.hint.list': 'Schreibe alle Teiler der kleineren Zahl auf.',
    'num.gcd.hint.which': 'Welche Teiler von {small} teilen auch {big}? Nimm den grössten.',
    'num.gcd.feedback.gave-lcm':
      'Der ggT ist höchstens so gross wie die kleinere Zahl. {l} ist ein Vielfaches, kein Teiler.',
    'num.gcd.feedback.gave-lcm.spoken':
      'Der grösste gemeinsame Teiler ist höchstens so gross wie die kleinere Zahl. {l} ist ein Vielfaches, kein Teiler.',
    'num.gcd.feedback.common-not-greatest':
      '{c} ist ein gemeinsamer Teiler, aber nicht der grösste. Gibt es einen grösseren?',
    'num.gcd.lesson.explain':
      '12 und 18 haben gemeinsame Teiler: 1, 2, 3 und 6. Der grösste davon heisst grösster gemeinsamer Teiler, kurz ggT. Mit ihm kürzt du einen Bruch in einem Schritt.',
    'num.gcd.lesson.explain.spoken':
      '12 und 18 haben gemeinsame Teiler: 1, 2, 3 und 6. Der grösste davon heisst grösster gemeinsamer Teiler. Mit ihm kürzt du einen Bruch in einem Schritt.',
  },
  'fr-CH': {
    'num.lcm.prompt': 'Trouve le PPMC de {a} et de {b}.',
    'num.lcm.prompt.spoken': 'Trouve le plus petit multiple commun de {a} et de {b}.',
    'num.lcm.step.multiples': `Écris les multiples de {big}${NBSP}: {list}.`,
    'num.lcm.step.first':
      '{m} est le premier multiple de {big} qui est aussi divisible par {small}.',
    'num.lcm.step.result': 'PPMC({a}, {b}) = {m}',
    'num.lcm.step.result.spoken': 'Le plus petit multiple commun de {a} et de {b} est {m}.',
    'num.lcm.hint.list': 'Écris les multiples du plus grand des deux nombres.',
    'num.lcm.hint.which': `Quel multiple de {big} est aussi divisible par {small}${NNBSP}?`,
    'num.lcm.feedback.product': `{p} est un multiple commun, mais pas le plus petit. Y en a-t-il un plus petit${NNBSP}?`,
    'num.lcm.feedback.gave-gcd':
      'Le PPMC est au moins aussi grand que le plus grand des deux nombres. {g} est un diviseur, pas un multiple.',
    'num.lcm.feedback.gave-gcd.spoken':
      'Le plus petit multiple commun est au moins aussi grand que le plus grand des deux nombres. {g} est un diviseur, pas un multiple.',
    'num.lcm.lesson.explain': `Les multiples de 4 et ceux de 6 forment deux suites. Certains nombres sont dans les deux${NBSP}: 12, 24, 36… Le plus petit s’appelle le plus petit multiple commun, le PPMC.`,
    'num.lcm.lesson.explain.spoken':
      'Les multiples de 4 et ceux de 6 forment deux suites. Certains nombres sont dans les deux : 12, 24, 36. Le plus petit s’appelle le plus petit multiple commun.',

    'num.gcd.prompt': 'Trouve le PGDC de {a} et de {b}.',
    'num.gcd.prompt.spoken': 'Trouve le plus grand diviseur commun de {a} et de {b}.',
    'num.gcd.step.divisors': `Diviseurs de {small}${NBSP}: {list}.`,
    'num.gcd.step.largest': 'Le plus grand d’entre eux qui divise aussi {big} est {g}.',
    'num.gcd.step.result': 'PGDC({a}, {b}) = {g}',
    'num.gcd.step.result.spoken': 'Le plus grand diviseur commun de {a} et de {b} est {g}.',
    'num.gcd.hint.list': 'Écris tous les diviseurs du plus petit des deux nombres.',
    'num.gcd.hint.which': `Quels diviseurs de {small} divisent aussi {big}${NNBSP}? Prends le plus grand.`,
    'num.gcd.feedback.gave-lcm':
      'Le PGDC est au plus aussi grand que le plus petit des deux nombres. {l} est un multiple, pas un diviseur.',
    'num.gcd.feedback.gave-lcm.spoken':
      'Le plus grand diviseur commun est au plus aussi grand que le plus petit des deux nombres. {l} est un multiple, pas un diviseur.',
    'num.gcd.feedback.common-not-greatest': `{c} est un diviseur commun, mais pas le plus grand. Y en a-t-il un plus grand${NNBSP}?`,
    'num.gcd.lesson.explain': `12 et 18 ont des diviseurs communs${NBSP}: 1, 2, 3 et 6. Le plus grand s’appelle le plus grand diviseur commun, le PGDC. Avec lui, tu simplifies une fraction en une seule étape.`,
    'num.gcd.lesson.explain.spoken':
      '12 et 18 ont des diviseurs communs : 1, 2, 3 et 6. Le plus grand s’appelle le plus grand diviseur commun. Avec lui, tu simplifies une fraction en une seule étape.',
  },
  'it-CH': {
    'num.lcm.prompt': 'Trova il mcm di {a} e {b}.',
    'num.lcm.prompt.spoken': 'Trova il minimo comune multiplo di {a} e {b}.',
    'num.lcm.step.multiples': 'Scrivi i multipli di {big}: {list}.',
    'num.lcm.step.first': '{m} è il primo multiplo di {big} che è anche divisibile per {small}.',
    'num.lcm.step.result': 'mcm({a}, {b}) = {m}',
    'num.lcm.step.result.spoken': 'Il minimo comune multiplo di {a} e {b} è {m}.',
    'num.lcm.hint.list': 'Scrivi i multipli del numero più grande.',
    'num.lcm.hint.which': 'Quale multiplo di {big} è anche divisibile per {small}?',
    'num.lcm.feedback.product':
      '{p} è un multiplo comune, ma non il più piccolo. Ce n’è uno più piccolo?',
    'num.lcm.feedback.gave-gcd':
      'Il mcm è almeno grande quanto il numero più grande. {g} è un divisore, non un multiplo.',
    'num.lcm.feedback.gave-gcd.spoken':
      'Il minimo comune multiplo è almeno grande quanto il numero più grande. {g} è un divisore, non un multiplo.',
    'num.lcm.lesson.explain':
      'I multipli di 4 e quelli di 6 formano due successioni. Alcuni numeri compaiono in entrambe: 12, 24, 36… Il più piccolo si chiama minimo comune multiplo, in breve mcm.',
    'num.lcm.lesson.explain.spoken':
      'I multipli di 4 e quelli di 6 formano due successioni. Alcuni numeri compaiono in entrambe: 12, 24, 36. Il più piccolo si chiama minimo comune multiplo.',

    'num.gcd.prompt': 'Trova il MCD di {a} e {b}.',
    'num.gcd.prompt.spoken': 'Trova il massimo comune divisore di {a} e {b}.',
    'num.gcd.step.divisors': 'Divisori di {small}: {list}.',
    'num.gcd.step.largest': 'Il più grande di questi che divide anche {big} è {g}.',
    'num.gcd.step.result': 'MCD({a}, {b}) = {g}',
    'num.gcd.step.result.spoken': 'Il massimo comune divisore di {a} e {b} è {g}.',
    'num.gcd.hint.list': 'Scrivi tutti i divisori del numero più piccolo.',
    'num.gcd.hint.which': 'Quali divisori di {small} dividono anche {big}? Prendi il più grande.',
    'num.gcd.feedback.gave-lcm':
      'Il MCD è al massimo grande quanto il numero più piccolo. {l} è un multiplo, non un divisore.',
    'num.gcd.feedback.gave-lcm.spoken':
      'Il massimo comune divisore è al massimo grande quanto il numero più piccolo. {l} è un multiplo, non un divisore.',
    'num.gcd.feedback.common-not-greatest':
      '{c} è un divisore comune, ma non il più grande. Ce n’è uno più grande?',
    'num.gcd.lesson.explain':
      '12 e 18 hanno dei divisori comuni: 1, 2, 3 e 6. Il più grande si chiama massimo comune divisore, in breve MCD. Con esso semplifichi una frazione in un solo passo.',
    'num.gcd.lesson.explain.spoken':
      '12 e 18 hanno dei divisori comuni: 1, 2, 3 e 6. Il più grande si chiama massimo comune divisore. Con esso semplifichi una frazione in un solo passo.',
  },
  en: {
    'num.lcm.prompt': 'Find the least common multiple of {a} and {b}.',
    'num.lcm.prompt.spoken': 'Find the least common multiple of {a} and {b}.',
    'num.lcm.step.multiples': 'List the multiples of {big}: {list}.',
    'num.lcm.step.first': '{m} is the first multiple of {big} that is also divisible by {small}.',
    'num.lcm.step.result': 'lcm({a}, {b}) = {m}',
    'num.lcm.step.result.spoken': 'The least common multiple of {a} and {b} is {m}.',
    'num.lcm.hint.list': 'Write down the multiples of the larger number.',
    'num.lcm.hint.which': 'Which multiple of {big} is also divisible by {small}?',
    'num.lcm.feedback.product':
      '{p} is a common multiple, but not the least one. Is there a smaller one?',
    'num.lcm.feedback.gave-gcd':
      'The least common multiple is at least as large as the larger number. {g} is a divisor, not a multiple.',
    'num.lcm.feedback.gave-gcd.spoken':
      'The least common multiple is at least as large as the larger number. {g} is a divisor, not a multiple.',
    'num.lcm.lesson.explain':
      'The multiples of 4 and the multiples of 6 form two lists. Some numbers are in both: 12, 24, 36 … The smallest of them is the least common multiple, lcm for short.',
    'num.lcm.lesson.explain.spoken':
      'The multiples of 4 and the multiples of 6 form two lists. Some numbers are in both: 12, 24, 36. The smallest of them is the least common multiple.',

    'num.gcd.prompt': 'Find the greatest common divisor of {a} and {b}.',
    'num.gcd.prompt.spoken': 'Find the greatest common divisor of {a} and {b}.',
    'num.gcd.step.divisors': 'Divisors of {small}: {list}.',
    'num.gcd.step.largest': 'The largest of them that also divides {big} is {g}.',
    'num.gcd.step.result': 'gcd({a}, {b}) = {g}',
    'num.gcd.step.result.spoken': 'The greatest common divisor of {a} and {b} is {g}.',
    'num.gcd.hint.list': 'Write down all divisors of the smaller number.',
    'num.gcd.hint.which': 'Which divisors of {small} also divide {big}? Take the largest.',
    'num.gcd.feedback.gave-lcm':
      'The greatest common divisor is at most as large as the smaller number. {l} is a multiple, not a divisor.',
    'num.gcd.feedback.gave-lcm.spoken':
      'The greatest common divisor is at most as large as the smaller number. {l} is a multiple, not a divisor.',
    'num.gcd.feedback.common-not-greatest':
      '{c} is a common divisor, but not the greatest. Is there a larger one?',
    'num.gcd.lesson.explain':
      '12 and 18 have common divisors: 1, 2, 3 and 6. The largest is the greatest common divisor, gcd for short. With it you reduce a fraction in one step.',
    'num.gcd.lesson.explain.spoken':
      '12 and 18 have common divisors: 1, 2, 3 and 6. The largest is the greatest common divisor. With it you reduce a fraction in one step.',
  },
  rm: {
    'num.lcm.prompt': 'Tschertga il pli pitschen multipel cuminaivel da {a} e {b}.',
    'num.lcm.prompt.spoken': 'Tschertga il pli pitschen multipel cuminaivel da {a} e {b}.',
    'num.lcm.step.multiples': 'Scriva ils multipels da {big}: {list}.',
    'num.lcm.step.first': '{m} è l’emprim multipel da {big} che è era divisibel tras {small}.',
    'num.lcm.step.result': 'Il pli pitschen multipel cuminaivel da {a} e {b} è {m}.',
    'num.lcm.step.result.spoken': 'Il pli pitschen multipel cuminaivel da {a} e {b} è {m}.',
    'num.lcm.hint.list': 'Scriva ils multipels dal dumber pli grond.',
    'num.lcm.hint.which': 'Tge multipel da {big} è era divisibel tras {small}?',
    'num.lcm.feedback.product':
      '{p} è in multipel cuminaivel, ma betg il pli pitschen. Datti in pli pitschen?',
    'num.lcm.feedback.gave-gcd':
      'Il pli pitschen multipel cuminaivel è almain uschè grond sco il dumber pli grond. {g} è in divisur, betg in multipel.',
    'num.lcm.feedback.gave-gcd.spoken':
      'Il pli pitschen multipel cuminaivel è almain uschè grond sco il dumber pli grond. {g} è in divisur, betg in multipel.',
    'num.lcm.lesson.explain':
      'Ils multipels da 4 e quels da 6 furman duas retschas. Insaquants dumbers èn en omaduas: 12, 24, 36 … Il pli pitschen da quels è il pli pitschen multipel cuminaivel.',
    'num.lcm.lesson.explain.spoken':
      'Ils multipels da 4 e quels da 6 furman duas retschas. Insaquants dumbers èn en omaduas: 12, 24, 36. Il pli pitschen da quels è il pli pitschen multipel cuminaivel.',

    'num.gcd.prompt': 'Tschertga il pli grond divisur cuminaivel da {a} e {b}.',
    'num.gcd.prompt.spoken': 'Tschertga il pli grond divisur cuminaivel da {a} e {b}.',
    'num.gcd.step.divisors': 'Divisurs da {small}: {list}.',
    'num.gcd.step.largest': 'Il pli grond da quels che divida era {big} è {g}.',
    'num.gcd.step.result': 'Il pli grond divisur cuminaivel da {a} e {b} è {g}.',
    'num.gcd.step.result.spoken': 'Il pli grond divisur cuminaivel da {a} e {b} è {g}.',
    'num.gcd.hint.list': 'Scriva tut ils divisurs dal dumber pli pitschen.',
    'num.gcd.hint.which': 'Tge divisurs da {small} dividan era {big}? Prenda il pli grond.',
    'num.gcd.feedback.gave-lcm':
      'Il pli grond divisur cuminaivel è maximalmain uschè grond sco il dumber pli pitschen. {l} è in multipel, betg in divisur.',
    'num.gcd.feedback.gave-lcm.spoken':
      'Il pli grond divisur cuminaivel è maximalmain uschè grond sco il dumber pli pitschen. {l} è in multipel, betg in divisur.',
    'num.gcd.feedback.common-not-greatest':
      '{c} è in divisur cuminaivel, ma betg il pli grond. Datti in pli grond?',
    'num.gcd.lesson.explain':
      '12 e 18 han divisurs cuminaivels: 1, 2, 3 e 6. Il pli grond da quels è il pli grond divisur cuminaivel. Cun el scursaneschas ti ina fracziun en in sol pass.',
    'num.gcd.lesson.explain.spoken':
      '12 e 18 han divisurs cuminaivels: 1, 2, 3 e 6. Il pli grond da quels è il pli grond divisur cuminaivel. Cun el scursaneschas ti ina fracziun en in sol pass.',
  },
}
