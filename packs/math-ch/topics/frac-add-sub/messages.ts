/**
 * Messages of the topic frac.add-sub (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'frac.add.unlike.hint.expand-one': 'Erweitere: {eq}',

    'frac.sub.like.prompt.missing': 'Welcher Bruch fehlt? {eq}',
    'frac.sub.like.prompt.missing.spoken': '{f} plus wie viel gibt {g}?',
    'frac.sub.like.step.whole': 'Schreibe das Ganze mit dem Nenner {n}: {eq}.',
    'frac.sub.like.step.missing':
      'Gesucht ist, wie viel von {f} bis {g} fehlt. Das ist eine Subtraktion.',
    'frac.sub.like.step.sub': 'Die Nenner sind gleich. Subtrahiere die Zähler: {eq}',
    'frac.sub.like.hint.same':
      'Die Nenner sind gleich, also sind die Stücke gleich gross. Nimm Stücke weg, der Nenner bleibt.',
    'frac.sub.like.hint.count': 'Rechne {expr}. Der Nenner bleibt {n}.',
    'frac.sub.like.hint.whole': 'Schreibe das Ganze als Bruch: {eq}.',
    'frac.sub.like.hint.missing': 'Wie viel fehlt von {f} bis {g}?',
    'frac.sub.like.feedback.added':
      'Du hast addiert. Gesucht ist, was zu {f} noch dazukommt, bis es {g} sind. Rechne {expr}.',
    'frac.sub.like.lesson.explain':
      'Gleich grosse Stücke kannst du einfach wegnehmen: {eq}. Der Nenner bleibt gleich, denn die Stücke bleiben gleich gross.',
    'frac.sub.unlike.step.sub': 'Jetzt sind die Nenner gleich. Subtrahiere die Zähler: {eq}',
    'frac.sub.unlike.feedback.num-and-den':
      'Zähler und Nenner darfst du nicht einfach subtrahieren. {wrong} ist sogar grösser als {first}, aber wer etwas wegnimmt, hat danach weniger. Mache zuerst die Nenner gleich.',
    'frac.sub.unlike.lesson.explain':
      'Von {f1} sollst du {f2} wegnehmen. Die Stücke sind verschieden gross. Schneide beide in Sechstel. Dann nimmst du gleich grosse Stücke weg: {eq}.',
    'frac.addsub.mixed.step.common':
      'Die Nenner der Brüche sind verschieden. Der gemeinsame Nenner ist {D}.',
    'frac.addsub.mixed.step.expand': 'Erweitere: {eq}.',
    'frac.addsub.mixed.step.exchange':
      '{small} ist kleiner als {large}. Tausche ein Ganzes in Stücke um, {one}: {eq}.',
    'frac.addsub.mixed.step.wholes': 'Rechne die Ganzen: {eq}.',
    'frac.addsub.mixed.step.fractions': 'Rechne die Brüche: {eq}.',
    'frac.addsub.mixed.step.carry':
      '{f} ist mehr als ein Ganzes: {eq}. Das Ganze kommt zu den Ganzen: {total}.',
    'frac.addsub.mixed.step.together': 'Ganze und Bruch zusammen: {eq}.',
    'frac.addsub.mixed.step.reduce': 'Kürze den Bruch: {eq}.',
    'frac.addsub.mixed.hint.parts': 'Rechne die Ganzen und die Brüche getrennt.',
    'frac.addsub.mixed.hint.carry':
      'Die Brüche zusammen sind mehr als ein Ganzes. Dieses Ganze kommt zu den Ganzen.',
    'frac.addsub.mixed.hint.exchange':
      'Der erste Bruch ist zu klein. Tausche ein Ganzes um: {one}.',
    'frac.addsub.mixed.feedback.drop-carry':
      'Die Brüche ergeben {f}, das ist mehr als ein Ganzes: {eq}. Dieses Ganze musst du zu den Ganzen zählen.',
    'frac.addsub.mixed.feedback.smaller-from-larger':
      'Du darfst die Brüche nicht vertauschen. Zu rechnen ist {expr}, und {small} ist kleiner als {large}. Tausche zuerst ein Ganzes um: {one}.',
    'frac.addsub.mixed.lesson.explain':
      'Rechne Ganze mit Ganzen und Brüche mit Brüchen: {wholes} und {fractions}. Weil {carry}, kommt noch ein Ganzes dazu: {eq}.',
    'frac.add.unlike.lesson.size-check':
      'Stimmt {claim}? Prüfe die Grösse: {rel}. Wer zu einem Halb etwas dazuzählt, bekommt mehr als ein Halb. Also stimmt es nicht. Mit gleichen Nennern geht es: {eq}.',
    'frac.add-sub.summary.like': 'Gleiche Nenner',
    'frac.add-sub.summary.like-rule':
      'Gleich grosse Stücke kannst du direkt zählen: Addiere oder subtrahiere die Zähler. Der Nenner bleibt.',
    'frac.add-sub.summary.like-picture': 'Zwei Siebtel und drei Siebtel sind fünf Siebtel: {eq}.',
    'frac.add-sub.summary.unlike': 'Verschiedene Nenner',
    'frac.add-sub.summary.unlike-rule':
      'Suche zuerst einen gemeinsamen Nenner, am besten das kgV der Nenner. Erweitere beide Brüche, rechne mit den Zählern und kürze am Schluss.',
    'frac.add-sub.summary.unlike-rule.spoken':
      'Suche zuerst einen gemeinsamen Nenner, am besten das kleinste gemeinsame Vielfache der Nenner. Erweitere beide Brüche, rechne mit den Zählern und kürze am Schluss.',
    'frac.add-sub.summary.size-check':
      'Nenner werden nie addiert: {claim} ist falsch, denn das Ergebnis muss grösser sein als {half}. Eine Grössenprüfung findet solche Fehler.',
    'frac.add-sub.summary.mixed': 'Gemischte Zahlen',
    'frac.add-sub.summary.mixed-rule':
      'Rechne Ganze und Brüche getrennt. Ergeben die Brüche mehr als ein Ganzes, kommt ein Ganzes zu den Ganzen. Ist beim Subtrahieren der erste Bruch zu klein, tausche zuerst ein Ganzes um.',
    'frac.add-sub.word.like': 'gleichnamig',
    'frac.add-sub.word.like.meaning':
      'Brüche mit dem gleichen Nenner, zum Beispiel zwei Siebtel und drei Siebtel.',
    'frac.add-sub.word.unlike': 'ungleichnamig',
    'frac.add-sub.word.unlike.meaning':
      'Brüche mit verschiedenen Nennern, zum Beispiel ein Viertel und ein Sechstel.',
    'frac.add-sub.word.common-den': 'gemeinsamer Nenner',
    'frac.add-sub.word.common-den.meaning': 'Ein Nenner, auf den man beide Brüche erweitern kann.',
    'frac.add-sub.word.lcm': 'kgV',
    'frac.add-sub.word.lcm.spoken': 'kleinstes gemeinsames Vielfaches',
    'frac.add-sub.word.lcm.meaning':
      'Das kleinste gemeinsame Vielfache: die kleinste Zahl, die in beiden Reihen vorkommt. Es ist der kleinste gemeinsame Nenner.',
    'frac.add-sub.word.mixed': 'gemischte Zahl',
    'frac.add-sub.word.mixed.meaning':
      'Ganze und ein Bruch zusammen, zum Beispiel zwei und drei Viertel.',
    'frac.add-sub.use.everyday': 'Im Alltag',
    'frac.add-sub.use.afternoon':
      'Nach der Schule übst du eine Dreiviertelstunde Klavier und machst eine halbe Stunde Hausaufgaben. Zusammen sind das {eq} Stunden, also 75 Minuten.',
    'frac.add-sub.use.gastro.who': 'Köchin EFZ',
    'frac.add-sub.use.gastro':
      'Für das Buffet füllt sie einen Rahmen GN 1/1 mit kleineren Gastronorm-Behältern. Ihre Grössen sind Teile des Rahmens: {eq} passt, {eq2} auch. {eq3} ergibt ebenfalls 1, aber diese Behälter passen nicht zusammen in den Rahmen: Die Summe 1 ist nötig, aber nicht genug.',
    'frac.add-sub.use.report.who': 'Sanitärinstallateurin EFZ',
    'frac.add-sub.use.report':
      'Auf ihrem Arbeitsrapport schreibt sie die Zeiten in Viertelstunden auf. Bevor die Kundin unterschreibt, zählt sie zusammen: {eq} Stunden.',
    'frac.add-sub.use.resistors.who': 'Elektronikerin EFZ',
    'frac.add-sub.use.resistors':
      'Schaltet sie zwei Widerstände parallel, addieren sich die Kehrwerte. Mit 20 Ω und 30 Ω: {eq}, und {res}. Der Gesamtwiderstand ist also 12 Ω.',
    'frac.add-sub.use.resistors.spoken':
      'Schaltet sie zwei Widerstände parallel, addieren sich die Kehrwerte. Mit 20 Ohm und 30 Ohm: {eq}, und {res}. Der Gesamtwiderstand ist also 12 Ohm.',
    'frac.add-sub.use.resistors.slider': 'Zweiter Widerstand (Ω)',
    'frac.add-sub.use.resistors.slider.spoken': 'Zweiter Widerstand in Ohm',
    'frac.add-sub.use.resistors.total': 'Gesamtwiderstand mit 20 Ω',
    'frac.add-sub.use.resistors.total.spoken': 'Gesamtwiderstand mit 20 Ohm',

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
    'frac.add.unlike.hint.expand-one': `Amplifie${NBSP}: {eq}`,

    'frac.sub.like.prompt.missing': `Quelle fraction manque${NNBSP}? {eq}`,
    'frac.sub.like.prompt.missing.spoken': `{f} plus combien égale {g}${NNBSP}?`,
    'frac.sub.like.step.whole': `Écris l’entier avec le dénominateur {n}${NBSP}: {eq}.`,
    'frac.sub.like.step.missing': 'On cherche ce qui manque de {f} à {g}. C’est une soustraction.',
    'frac.sub.like.step.sub': `Les dénominateurs sont égaux. Soustrais les numérateurs${NBSP}: {eq}`,
    'frac.sub.like.hint.same':
      'Les dénominateurs sont égaux, donc les parts ont la même taille. Enlève des parts, le dénominateur reste.',
    'frac.sub.like.hint.count': 'Calcule {expr}. Le dénominateur reste {n}.',
    'frac.sub.like.hint.whole': `Écris l’entier comme une fraction${NBSP}: {eq}.`,
    'frac.sub.like.hint.missing': `Combien manque-t-il de {f} à {g}${NNBSP}?`,
    'frac.sub.like.feedback.added':
      'Tu as additionné. On cherche ce qu’il faut ajouter à {f} pour obtenir {g}. Calcule {expr}.',
    'frac.sub.like.lesson.explain': `Des parts de même taille, tu peux simplement les enlever${NBSP}: {eq}. Le dénominateur ne change pas, car les parts gardent la même taille.`,
    'frac.sub.unlike.step.sub': `Maintenant, les dénominateurs sont égaux. Soustrais les numérateurs${NBSP}: {eq}`,
    'frac.sub.unlike.feedback.num-and-den':
      'On ne soustrait pas les numérateurs et les dénominateurs. {wrong} est même plus grand que {first}, alors qu’en enlevant quelque chose, il reste moins. Rends d’abord les dénominateurs égaux.',
    'frac.sub.unlike.lesson.explain': `Tu dois enlever {f2} de {f1}. Les parts n’ont pas la même taille. Coupe les deux en sixièmes. Tu enlèves alors des parts de même taille${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.common':
      'Les dénominateurs des fractions sont différents. Le dénominateur commun est {D}.',
    'frac.addsub.mixed.step.expand': `Amplifie${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.exchange': `{small} est plus petit que {large}. Échange un entier contre des parts, {one}${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.wholes': `Calcule les entiers${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.fractions': `Calcule les fractions${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.carry': `{f} est plus qu’un entier${NBSP}: {eq}. Cet entier va avec les entiers${NBSP}: {total}.`,
    'frac.addsub.mixed.step.together': `Les entiers et la fraction ensemble${NBSP}: {eq}.`,
    'frac.addsub.mixed.step.reduce': `Simplifie la fraction${NBSP}: {eq}.`,
    'frac.addsub.mixed.hint.parts': 'Calcule séparément les entiers et les fractions.',
    'frac.addsub.mixed.hint.carry':
      'Ensemble, les fractions font plus qu’un entier. Cet entier va avec les entiers.',
    'frac.addsub.mixed.hint.exchange': `La première fraction est trop petite. Échange un entier${NBSP}: {one}.`,
    'frac.addsub.mixed.feedback.drop-carry': `Les fractions donnent {f}, c’est plus qu’un entier${NBSP}: {eq}. Tu dois compter cet entier avec les entiers.`,
    'frac.addsub.mixed.feedback.smaller-from-larger': `Tu ne peux pas inverser les fractions. Il faut calculer {expr}, et {small} est plus petit que {large}. Échange d’abord un entier${NBSP}: {one}.`,
    'frac.addsub.mixed.lesson.explain': `Calcule les entiers avec les entiers et les fractions avec les fractions${NBSP}: {wholes} et {fractions}. Comme {carry}, il y a encore un entier en plus${NBSP}: {eq}.`,
    'frac.add.unlike.lesson.size-check': `Est-ce que {claim}${NNBSP}? Vérifie la taille${NBSP}: {rel}. Si on ajoute quelque chose à un demi, on obtient plus qu’un demi. Donc c’est faux. Avec le même dénominateur, ça marche${NBSP}: {eq}.`,
    'frac.add-sub.summary.like': 'Même dénominateur',
    'frac.add-sub.summary.like-rule': `Des parts de même taille se comptent directement${NBSP}: additionne ou soustrais les numérateurs. Le dénominateur reste.`,
    'frac.add-sub.summary.like-picture': `Deux septièmes et trois septièmes font cinq septièmes${NBSP}: {eq}.`,
    'frac.add-sub.summary.unlike': 'Dénominateurs différents',
    'frac.add-sub.summary.unlike-rule':
      'Cherche d’abord un dénominateur commun, le mieux est le PPMC des dénominateurs. Amplifie les deux fractions, calcule avec les numérateurs et simplifie à la fin.',
    'frac.add-sub.summary.unlike-rule.spoken':
      'Cherche d’abord un dénominateur commun, le mieux est le plus petit multiple commun des dénominateurs. Amplifie les deux fractions, calcule avec les numérateurs et simplifie à la fin.',
    'frac.add-sub.summary.size-check': `On n’additionne jamais les dénominateurs${NBSP}: {claim} est faux, car le résultat doit être plus grand que {half}. Vérifier la taille permet de trouver ce genre d’erreur.`,
    'frac.add-sub.summary.mixed': 'Nombres mixtes',
    'frac.add-sub.summary.mixed-rule':
      'Calcule séparément les entiers et les fractions. Si les fractions font plus qu’un entier, un entier va avec les entiers. Si, en soustrayant, la première fraction est trop petite, échange d’abord un entier.',
    'frac.add-sub.word.like': 'de même dénominateur',
    'frac.add-sub.word.like.meaning':
      'Des fractions qui ont le même dénominateur, par exemple deux septièmes et trois septièmes.',
    'frac.add-sub.word.unlike': 'de dénominateurs différents',
    'frac.add-sub.word.unlike.meaning':
      'Des fractions qui ont des dénominateurs différents, par exemple un quart et un sixième.',
    'frac.add-sub.word.common-den': 'dénominateur commun',
    'frac.add-sub.word.common-den.meaning':
      'Un dénominateur auquel on peut amplifier les deux fractions.',
    'frac.add-sub.word.lcm': 'PPMC',
    'frac.add-sub.word.lcm.spoken': 'plus petit multiple commun',
    'frac.add-sub.word.lcm.meaning': `Le plus petit multiple commun${NBSP}: le plus petit nombre qui se trouve dans les deux livrets. C’est le plus petit dénominateur commun.`,
    'frac.add-sub.word.mixed': 'nombre mixte',
    'frac.add-sub.word.mixed.meaning':
      'Des entiers et une fraction ensemble, par exemple deux et trois quarts.',
    'frac.add-sub.use.everyday': 'Au quotidien',
    'frac.add-sub.use.afternoon':
      'Après l’école, tu fais trois quarts d’heure de piano et une demi-heure de devoirs. Ensemble, cela fait {eq} heures, soit 75 minutes.',
    'frac.add-sub.use.gastro.who': 'Cuisinière CFC',
    'frac.add-sub.use.gastro': `Pour le buffet, elle remplit un cadre GN 1/1 avec des bacs gastronormes plus petits. Leurs tailles sont des parts du cadre${NBSP}: {eq} convient, {eq2} aussi. {eq3} fait aussi 1, mais ces bacs ne rentrent pas ensemble dans le cadre${NBSP}: la somme 1 est nécessaire, mais pas suffisante.`,
    'frac.add-sub.use.report.who': 'Installatrice sanitaire CFC',
    'frac.add-sub.use.report': `Sur son rapport de travail, elle note les temps en quarts d’heure. Avant que la cliente signe, elle les additionne${NBSP}: {eq} heures.`,
    'frac.add-sub.use.resistors.who': 'Électronicienne CFC',
    'frac.add-sub.use.resistors': `Quand elle branche deux résistances en parallèle, leurs inverses s’additionnent. Avec 20 Ω et 30 Ω${NBSP}: {eq}, et {res}. La résistance totale est donc de 12 Ω.`,
    'frac.add-sub.use.resistors.spoken': `Quand elle branche deux résistances en parallèle, leurs inverses s’additionnent. Avec 20 ohms et 30 ohms${NBSP}: {eq}, et {res}. La résistance totale est donc de 12 ohms.`,
    'frac.add-sub.use.resistors.slider': 'Deuxième résistance (Ω)',
    'frac.add-sub.use.resistors.slider.spoken': 'Deuxième résistance en ohms',
    'frac.add-sub.use.resistors.total': 'Résistance totale avec 20 Ω',
    'frac.add-sub.use.resistors.total.spoken': 'Résistance totale avec 20 ohms',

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
    'frac.add.unlike.hint.expand-one': 'Amplifica: {eq}',

    'frac.sub.like.prompt.missing': 'Quale frazione manca? {eq}',
    'frac.sub.like.prompt.missing.spoken': '{f} più quanto fa {g}?',
    'frac.sub.like.step.whole': 'Scrivi l’intero con il denominatore {n}: {eq}.',
    'frac.sub.like.step.missing': 'Si cerca quanto manca da {f} a {g}. È una sottrazione.',
    'frac.sub.like.step.sub': 'I denominatori sono uguali. Sottrai i numeratori: {eq}',
    'frac.sub.like.hint.same':
      'I denominatori sono uguali, quindi le parti sono grandi uguali. Togli delle parti, il denominatore resta.',
    'frac.sub.like.hint.count': 'Calcola {expr}. Il denominatore resta {n}.',
    'frac.sub.like.hint.whole': 'Scrivi l’intero come frazione: {eq}.',
    'frac.sub.like.hint.missing': 'Quanto manca da {f} a {g}?',
    'frac.sub.like.feedback.added':
      'Hai addizionato. Si cerca che cosa bisogna aggiungere a {f} per arrivare a {g}. Calcola {expr}.',
    'frac.sub.like.lesson.explain':
      'Parti uguali le puoi semplicemente togliere: {eq}. Il denominatore non cambia, perché le parti restano grandi uguali.',
    'frac.sub.unlike.step.sub': 'Ora i denominatori sono uguali. Sottrai i numeratori: {eq}',
    'frac.sub.unlike.feedback.num-and-den':
      'Non si sottraggono semplicemente numeratori e denominatori. {wrong} è addirittura maggiore di {first}, ma se togli qualcosa ne resta di meno. Prima rendi uguali i denominatori.',
    'frac.sub.unlike.lesson.explain':
      'Devi togliere {f2} da {f1}. Le parti non sono grandi uguali. Taglia entrambe in sesti. Così togli parti uguali: {eq}.',
    'frac.addsub.mixed.step.common':
      'I denominatori delle frazioni sono diversi. Il denominatore comune è {D}.',
    'frac.addsub.mixed.step.expand': 'Amplifica: {eq}.',
    'frac.addsub.mixed.step.exchange':
      '{small} è minore di {large}. Cambia un intero in parti, {one}: {eq}.',
    'frac.addsub.mixed.step.wholes': 'Calcola gli interi: {eq}.',
    'frac.addsub.mixed.step.fractions': 'Calcola le frazioni: {eq}.',
    'frac.addsub.mixed.step.carry':
      '{f} è più di un intero: {eq}. Questo intero va con gli interi: {total}.',
    'frac.addsub.mixed.step.together': 'Interi e frazione insieme: {eq}.',
    'frac.addsub.mixed.step.reduce': 'Semplifica la frazione: {eq}.',
    'frac.addsub.mixed.hint.parts': 'Calcola separatamente gli interi e le frazioni.',
    'frac.addsub.mixed.hint.carry':
      'Insieme le frazioni fanno più di un intero. Questo intero va con gli interi.',
    'frac.addsub.mixed.hint.exchange':
      'La prima frazione è troppo piccola. Cambia un intero: {one}.',
    'frac.addsub.mixed.feedback.drop-carry':
      'Le frazioni danno {f}, cioè più di un intero: {eq}. Devi contare questo intero con gli interi.',
    'frac.addsub.mixed.feedback.smaller-from-larger':
      'Non puoi scambiare le frazioni. Bisogna calcolare {expr}, e {small} è minore di {large}. Prima cambia un intero: {one}.',
    'frac.addsub.mixed.lesson.explain':
      'Calcola gli interi con gli interi e le frazioni con le frazioni: {wholes} e {fractions}. Poiché {carry}, si aggiunge ancora un intero: {eq}.',
    'frac.add.unlike.lesson.size-check':
      'È vero che {claim}? Controlla la grandezza: {rel}. Se aggiungi qualcosa a un mezzo, ottieni più di un mezzo. Quindi è sbagliato. Con lo stesso denominatore funziona: {eq}.',
    'frac.add-sub.summary.like': 'Stesso denominatore',
    'frac.add-sub.summary.like-rule':
      'Parti uguali si contano direttamente: addiziona o sottrai i numeratori. Il denominatore resta.',
    'frac.add-sub.summary.like-picture': 'Due settimi e tre settimi fanno cinque settimi: {eq}.',
    'frac.add-sub.summary.unlike': 'Denominatori diversi',
    'frac.add-sub.summary.unlike-rule':
      'Cerca prima un denominatore comune, meglio il mcm dei denominatori. Amplifica entrambe le frazioni, calcola con i numeratori e alla fine semplifica.',
    'frac.add-sub.summary.unlike-rule.spoken':
      'Cerca prima un denominatore comune, meglio il minimo comune multiplo dei denominatori. Amplifica entrambe le frazioni, calcola con i numeratori e alla fine semplifica.',
    'frac.add-sub.summary.size-check':
      'I denominatori non si addizionano mai: {claim} è sbagliato, perché il risultato deve essere maggiore di {half}. Un controllo della grandezza trova questi errori.',
    'frac.add-sub.summary.mixed': 'Numeri misti',
    'frac.add-sub.summary.mixed-rule':
      'Calcola separatamente gli interi e le frazioni. Se le frazioni fanno più di un intero, un intero va con gli interi. Se sottraendo la prima frazione è troppo piccola, cambia prima un intero.',
    'frac.add-sub.word.like': 'con lo stesso denominatore',
    'frac.add-sub.word.like.meaning':
      'Frazioni che hanno lo stesso denominatore, per esempio due settimi e tre settimi.',
    'frac.add-sub.word.unlike': 'con denominatori diversi',
    'frac.add-sub.word.unlike.meaning':
      'Frazioni con denominatori diversi, per esempio un quarto e un sesto.',
    'frac.add-sub.word.common-den': 'denominatore comune',
    'frac.add-sub.word.common-den.meaning':
      'Un denominatore a cui si possono amplificare entrambe le frazioni.',
    'frac.add-sub.word.lcm': 'mcm',
    'frac.add-sub.word.lcm.spoken': 'minimo comune multiplo',
    'frac.add-sub.word.lcm.meaning':
      'Il minimo comune multiplo: il numero più piccolo che si trova in entrambe le tabelline. È il minimo denominatore comune.',
    'frac.add-sub.word.mixed': 'numero misto',
    'frac.add-sub.word.mixed.meaning':
      'Interi e una frazione insieme, per esempio due e tre quarti.',
    'frac.add-sub.use.everyday': 'Nella vita di tutti i giorni',
    'frac.add-sub.use.afternoon':
      'Dopo la scuola fai tre quarti d’ora di pianoforte e mezz’ora di compiti. Insieme fanno {eq} ore, cioè 75 minuti.',
    'frac.add-sub.use.gastro.who': 'Cuoca AFC',
    'frac.add-sub.use.gastro':
      'Per il buffet riempie un telaio GN 1/1 con contenitori gastronorm più piccoli. Le loro grandezze sono parti del telaio: {eq} va bene, {eq2} anche. Anche {eq3} fa 1, ma questi contenitori non stanno insieme nel telaio: la somma 1 è necessaria, ma non basta.',
    'frac.add-sub.use.report.who': 'Installatrice sanitaria AFC',
    'frac.add-sub.use.report':
      'Sul suo rapporto di lavoro scrive i tempi in quarti d’ora. Prima che la cliente firmi, li somma: {eq} ore.',
    'frac.add-sub.use.resistors.who': 'Elettronica AFC',
    'frac.add-sub.use.resistors':
      'Quando collega due resistenze in parallelo, si sommano i loro reciproci. Con 20 Ω e 30 Ω: {eq}, e {res}. La resistenza totale è quindi 12 Ω.',
    'frac.add-sub.use.resistors.spoken':
      'Quando collega due resistenze in parallelo, si sommano i loro reciproci. Con 20 ohm e 30 ohm: {eq}, e {res}. La resistenza totale è quindi 12 ohm.',
    'frac.add-sub.use.resistors.slider': 'Seconda resistenza (Ω)',
    'frac.add-sub.use.resistors.slider.spoken': 'Seconda resistenza in ohm',
    'frac.add-sub.use.resistors.total': 'Resistenza totale con 20 Ω',
    'frac.add-sub.use.resistors.total.spoken': 'Resistenza totale con 20 ohm',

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
    'frac.add.unlike.hint.expand-one': 'Expand: {eq}',

    'frac.sub.like.prompt.missing': 'Which fraction is missing? {eq}',
    'frac.sub.like.prompt.missing.spoken': '{f} plus how much makes {g}?',
    'frac.sub.like.step.whole': 'Write the whole with the denominator {n}: {eq}.',
    'frac.sub.like.step.missing':
      'You are looking for how much is missing from {f} to {g}. That is a subtraction.',
    'frac.sub.like.step.sub': 'The denominators are the same. Subtract the numerators: {eq}',
    'frac.sub.like.hint.same':
      'The denominators are the same, so the pieces are the same size. Take pieces away; the denominator stays.',
    'frac.sub.like.hint.count': 'Work out {expr}. The denominator stays {n}.',
    'frac.sub.like.hint.whole': 'Write the whole as a fraction: {eq}.',
    'frac.sub.like.hint.missing': 'How much is missing from {f} to {g}?',
    'frac.sub.like.feedback.added':
      'You added. You are looking for what must be added to {f} to make {g}. Work out {expr}.',
    'frac.sub.like.lesson.explain':
      'You can simply take away pieces of the same size: {eq}. The denominator stays the same, because the pieces stay the same size.',
    'frac.sub.unlike.step.sub': 'Now the denominators are the same. Subtract the numerators: {eq}',
    'frac.sub.unlike.feedback.num-and-den':
      'You cannot just subtract the numerators and the denominators. {wrong} is even larger than {first}, but taking something away leaves less. Make the denominators the same first.',
    'frac.sub.unlike.lesson.explain':
      'You need to take {f2} away from {f1}. The pieces are different sizes. Cut both into sixths. Then you take away pieces of the same size: {eq}.',
    'frac.addsub.mixed.step.common':
      'The denominators of the fractions are different. The common denominator is {D}.',
    'frac.addsub.mixed.step.expand': 'Expand: {eq}.',
    'frac.addsub.mixed.step.exchange':
      '{small} is less than {large}. Exchange one whole for pieces, {one}: {eq}.',
    'frac.addsub.mixed.step.wholes': 'Work out the wholes: {eq}.',
    'frac.addsub.mixed.step.fractions': 'Work out the fractions: {eq}.',
    'frac.addsub.mixed.step.carry':
      '{f} is more than one whole: {eq}. That whole goes with the wholes: {total}.',
    'frac.addsub.mixed.step.together': 'Wholes and fraction together: {eq}.',
    'frac.addsub.mixed.step.reduce': 'Reduce the fraction: {eq}.',
    'frac.addsub.mixed.hint.parts': 'Work out the wholes and the fractions separately.',
    'frac.addsub.mixed.hint.carry':
      'Together the fractions make more than one whole. That whole goes with the wholes.',
    'frac.addsub.mixed.hint.exchange':
      'The first fraction is too small. Exchange one whole: {one}.',
    'frac.addsub.mixed.feedback.drop-carry':
      'The fractions make {f}, which is more than one whole: {eq}. Count that whole with the wholes.',
    'frac.addsub.mixed.feedback.smaller-from-larger':
      'You cannot swap the fractions. The calculation is {expr}, and {small} is less than {large}. Exchange one whole first: {one}.',
    'frac.addsub.mixed.lesson.explain':
      'Work out wholes with wholes and fractions with fractions: {wholes} and {fractions}. Since {carry}, there is one more whole: {eq}.',
    'frac.add.unlike.lesson.size-check':
      'Is {claim} true? Check the size: {rel}. Adding something to one half gives more than one half. So it is wrong. With the same denominator it works: {eq}.',
    'frac.add-sub.summary.like': 'Same denominator',
    'frac.add-sub.summary.like-rule':
      'Pieces of the same size can be counted directly: add or subtract the numerators. The denominator stays.',
    'frac.add-sub.summary.like-picture':
      'Two sevenths and three sevenths make five sevenths: {eq}.',
    'frac.add-sub.summary.unlike': 'Different denominators',
    'frac.add-sub.summary.unlike-rule':
      'First find a common denominator, best the least common multiple of the denominators. Expand both fractions, work with the numerators and reduce at the end.',
    'frac.add-sub.summary.unlike-rule.spoken':
      'First find a common denominator, best the least common multiple of the denominators. Expand both fractions, work with the numerators and reduce at the end.',
    'frac.add-sub.summary.size-check':
      'Denominators are never added: {claim} is wrong, because the result must be larger than {half}. A size check finds such mistakes.',
    'frac.add-sub.summary.mixed': 'Mixed numbers',
    'frac.add-sub.summary.mixed-rule':
      'Work out the wholes and the fractions separately. If the fractions make more than one whole, one whole goes with the wholes. If, when subtracting, the first fraction is too small, exchange one whole first.',
    'frac.add-sub.word.like': 'like fractions',
    'frac.add-sub.word.like.meaning':
      'Fractions with the same denominator, for example two sevenths and three sevenths.',
    'frac.add-sub.word.unlike': 'unlike fractions',
    'frac.add-sub.word.unlike.meaning':
      'Fractions with different denominators, for example one quarter and one sixth.',
    'frac.add-sub.word.common-den': 'common denominator',
    'frac.add-sub.word.common-den.meaning': 'A denominator both fractions can be expanded to.',
    'frac.add-sub.word.lcm': 'lcm',
    'frac.add-sub.word.lcm.spoken': 'least common multiple',
    'frac.add-sub.word.lcm.meaning':
      'The least common multiple: the smallest number in both times tables. It is the lowest common denominator.',
    'frac.add-sub.word.mixed': 'mixed number',
    'frac.add-sub.word.mixed.meaning':
      'Wholes and a fraction together, for example two and three quarters.',
    'frac.add-sub.use.everyday': 'In everyday life',
    'frac.add-sub.use.afternoon':
      'After school you practise the piano for three quarters of an hour and do homework for half an hour. Together that is {eq} hours, so 75 minutes.',
    'frac.add-sub.use.gastro.who': 'Cook (EFZ)',
    'frac.add-sub.use.gastro':
      'For the buffet she fills a GN 1/1 frame with smaller Gastronorm containers. Their sizes are parts of the frame: {eq} fits, and so does {eq2}. {eq3} also makes 1, but these containers do not fit into the frame together: a sum of 1 is needed, but not enough.',
    'frac.add-sub.use.report.who': 'Plumber (EFZ)',
    'frac.add-sub.use.report':
      'On her work report she writes the times in quarter hours. Before the customer signs, she adds them up: {eq} hours.',
    'frac.add-sub.use.resistors.who': 'Electronics technician (EFZ)',
    'frac.add-sub.use.resistors':
      'When she connects two resistors in parallel, their reciprocals add up. With 20 Ω and 30 Ω: {eq}, and {res}. So the total resistance is 12 Ω.',
    'frac.add-sub.use.resistors.spoken':
      'When she connects two resistors in parallel, their reciprocals add up. With 20 ohms and 30 ohms: {eq}, and {res}. So the total resistance is 12 ohms.',
    'frac.add-sub.use.resistors.slider': 'Second resistor (Ω)',
    'frac.add-sub.use.resistors.slider.spoken': 'Second resistor in ohms',
    'frac.add-sub.use.resistors.total': 'Total resistance with 20 Ω',
    'frac.add-sub.use.resistors.total.spoken': 'Total resistance with 20 ohms',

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
    'frac.add.unlike.hint.expand-one': 'Extenda: {eq}',

    'frac.sub.like.prompt.missing': 'Tge fracziun manca? {eq}',
    'frac.sub.like.prompt.missing.spoken': '{f} plus quant dat {g}?',
    'frac.sub.like.step.whole': 'Scriva l’entir cun il numnader {n}: {eq}.',
    'frac.sub.like.step.missing':
      'Ins tschertga quant che manca da {f} fin {g}. Quai è ina subtracziun.',
    'frac.sub.like.step.sub': 'Ils numnaders èn ils medems. Subtrahescha ils dumbraders: {eq}',
    'frac.sub.like.hint.same':
      'Ils numnaders èn ils medems, uschia èn las parts tuttina grondas. Prenda davent parts, il numnader resta.',
    'frac.sub.like.hint.count': 'Quinta {expr}. Il numnader resta {n}.',
    'frac.sub.like.hint.whole': 'Scriva l’entir sco fracziun: {eq}.',
    'frac.sub.like.hint.missing': 'Quant manca da {f} fin {g}?',
    'frac.sub.like.feedback.added':
      'Ti has addì. Ins tschertga tge che sto vegnir tar {f}, fin ch’i dat {g}. Quinta {expr}.',
    'frac.sub.like.lesson.explain':
      'Parts tuttina grondas pos ti simplamain prender davent: {eq}. Il numnader resta il medem, perquai che las parts restan tuttina grondas.',
    'frac.sub.unlike.step.sub':
      'Ussa èn ils numnaders ils medems. Subtrahescha ils dumbraders: {eq}',
    'frac.sub.unlike.feedback.num-and-den':
      'Ti na dastas betg simplamain subtrahar dumbraders e numnaders. {wrong} è schizunt pli grond che {first}, ma sch’ins prenda davent insatge, resta main. Fa l’emprim ils numnaders ils medems.',
    'frac.sub.unlike.lesson.explain':
      'Ti stos prender davent {f2} da {f1}. Las parts n’èn betg tuttina grondas. Taglia omaduas en sisavels. Lura prendas ti davent parts tuttina grondas: {eq}.',
    'frac.addsub.mixed.step.common':
      'Ils numnaders da las fracziuns èn differents. Il numnader cuminaivel è {D}.',
    'frac.addsub.mixed.step.expand': 'Extenda: {eq}.',
    'frac.addsub.mixed.step.exchange':
      '{small} è pli pitschen che {large}. Barata in entir en parts, {one}: {eq}.',
    'frac.addsub.mixed.step.wholes': 'Quinta ils entirs: {eq}.',
    'frac.addsub.mixed.step.fractions': 'Quinta las fracziuns: {eq}.',
    'frac.addsub.mixed.step.carry':
      '{f} è dapli ch’in entir: {eq}. Quest entir va tar ils entirs: {total}.',
    'frac.addsub.mixed.step.together': 'Entirs e fracziun ensemen: {eq}.',
    'frac.addsub.mixed.step.reduce': 'Scursanescha la fracziun: {eq}.',
    'frac.addsub.mixed.hint.parts': 'Quinta separadamain ils entirs e las fracziuns.',
    'frac.addsub.mixed.hint.carry':
      'Ensemen fan las fracziuns dapli ch’in entir. Quest entir va tar ils entirs.',
    'frac.addsub.mixed.hint.exchange':
      'L’emprima fracziun è memia pitschna. Barata in entir: {one}.',
    'frac.addsub.mixed.feedback.drop-carry':
      'Las fracziuns dattan {f}, quai è dapli ch’in entir: {eq}. Quest entir stos ti dumbrar tar ils entirs.',
    'frac.addsub.mixed.feedback.smaller-from-larger':
      'Ti na dastas betg barattar las fracziuns. Ins sto quintar {expr}, e {small} è pli pitschen che {large}. Barata l’emprim in entir: {one}.',
    'frac.addsub.mixed.lesson.explain':
      'Quinta entirs cun entirs e fracziuns cun fracziuns: {wholes} e {fractions}. Perquai che {carry}, vegn anc in entir latiers: {eq}.',
    'frac.add.unlike.lesson.size-check':
      'È {claim} endretg? Controllescha la grondezza: {rel}. Sch’ins agiunta insatge ad in mez, dat quai dapli ch’in mez. Pia è quai fallà. Cun il medem numnader va quai: {eq}.',
    'frac.add-sub.summary.like': 'Medem numnader',
    'frac.add-sub.summary.like-rule':
      'Parts tuttina grondas pos ti dumbrar directamain: Addescha u subtrahescha ils dumbraders. Il numnader resta.',
    'frac.add-sub.summary.like-picture':
      'Dus settavels e trais settavels fan tschintg settavels: {eq}.',
    'frac.add-sub.summary.unlike': 'Numnaders differents',
    'frac.add-sub.summary.unlike-rule':
      'Tschertga l’emprim in numnader cuminaivel, il meglier il pli pitschen multipel cuminaivel dals numnaders. Extenda omaduas fracziuns, quinta cun ils dumbraders e scursanescha a la fin.',
    'frac.add-sub.summary.unlike-rule.spoken':
      'Tschertga l’emprim in numnader cuminaivel, il meglier il pli pitschen multipel cuminaivel dals numnaders. Extenda omaduas fracziuns, quinta cun ils dumbraders e scursanescha a la fin.',
    'frac.add-sub.summary.size-check':
      'Numnaders na vegnan mai addids: {claim} è fallà, perquai ch’il resultat sto esser pli grond che {half}. In controlla da la grondezza chatta tals sbagls.',
    'frac.add-sub.summary.mixed': 'Dumbers maschadads',
    'frac.add-sub.summary.mixed-rule':
      'Quinta separadamain ils entirs e las fracziuns. Sche las fracziuns fan dapli ch’in entir, va in entir tar ils entirs. Sche l’emprima fracziun è memia pitschna cun subtrahar, barata l’emprim in entir.',
    'frac.add-sub.word.like': 'cun il medem numnader',
    'frac.add-sub.word.like.meaning':
      'Fracziuns cun il medem numnader, per exempel dus settavels e trais settavels.',
    'frac.add-sub.word.unlike': 'cun numnaders differents',
    'frac.add-sub.word.unlike.meaning':
      'Fracziuns cun numnaders differents, per exempel in quart ed in sisavel.',
    'frac.add-sub.word.common-den': 'numnader cuminaivel',
    'frac.add-sub.word.common-den.meaning':
      'In numnader, sin il qual ins po extender omaduas fracziuns.',
    'frac.add-sub.word.lcm': 'il pli pitschen multipel cuminaivel',
    'frac.add-sub.word.lcm.spoken': 'il pli pitschen multipel cuminaivel',
    'frac.add-sub.word.lcm.meaning':
      'Il pli pitschen dumber che stat en omaduas tabellas. El è il pli pitschen numnader cuminaivel.',
    'frac.add-sub.word.mixed': 'dumber maschadà',
    'frac.add-sub.word.mixed.meaning':
      'Entirs ed ina fracziun ensemen, per exempel dus e trais quarts.',
    'frac.add-sub.use.everyday': 'En il mintgadi',
    'frac.add-sub.use.afternoon':
      'Suenter la scola exercitas ti trais quarts d’ura clavazin e fas ina mes’ura pensums. Ensemen fa quai {eq} uras, pia 75 minutas.',
    'frac.add-sub.use.gastro.who': 'Cuschiniera EFZ',
    'frac.add-sub.use.gastro':
      'Per il buffet emplenescha ella in rom GN 1/1 cun recipients gastronorm pli pitschens. Lur grondezzas èn parts dal rom: {eq} va, {eq2} era. Era {eq3} dat 1, ma quests recipients na stattan betg ensemen en il rom: La summa 1 è necessaria, ma na tanscha betg.',
    'frac.add-sub.use.report.who': 'Installatura sanitara EFZ',
    'frac.add-sub.use.report':
      'Sin ses rapport da lavur scriva ella las uras en quarts d’ura. Avant che la clienta suttascriva, fa ella la summa: {eq} uras.',
    'frac.add-sub.use.resistors.who': 'Electronicra EFZ',
    'frac.add-sub.use.resistors':
      'Sch’ella collia duas resistenzas en parallel, sa summeschan lur valurs inversas. Cun 20 Ω e 30 Ω: {eq}, e {res}. La resistenza totala è pia 12 Ω.',
    'frac.add-sub.use.resistors.spoken':
      'Sch’ella collia duas resistenzas en parallel, sa summeschan lur valurs inversas. Cun 20 ohm e 30 ohm: {eq}, e {res}. La resistenza totala è pia 12 ohm.',
    'frac.add-sub.use.resistors.slider': 'Segunda resistenza (Ω)',
    'frac.add-sub.use.resistors.slider.spoken': 'Segunda resistenza en ohm',
    'frac.add-sub.use.resistors.total': 'Resistenza totala cun 20 Ω',
    'frac.add-sub.use.resistors.total.spoken': 'Resistenza totala cun 20 ohm',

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
