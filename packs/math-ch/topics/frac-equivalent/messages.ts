/**
 * Messages of the topic frac.equivalent (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'frac.compare.relation':
      '{a} {rel, select, lt {ist kleiner als} gt {ist grösser als} other {ist gleich}} {b}',
    'frac.compare.prompt.relation': 'Vergleiche {f} und {g}. Was stimmt?',
    'frac.compare.prompt.larger': 'Welcher Bruch ist grösser: {f} oder {g}?',
    'frac.compare.prompt.largest': 'Welcher Bruch ist am grössten?',
    'frac.compare.step.same-den':
      'Beide Brüche haben den Nenner {d}: Alle Stücke sind gleich gross. Mehr Stücke sind mehr.',
    'frac.compare.step.numerators': 'Vergleiche die Zähler: {rel}.',
    'frac.compare.step.same-num':
      'Beide Brüche haben den Zähler {a}: gleich viele Stücke. Es kommt auf die Grösse der Stücke an.',
    'frac.compare.step.unit': 'Je mehr Teile, desto kleiner ist jeder Teil: {rel}.',
    'frac.compare.step.half':
      'Die Nenner sind verschieden. Ein Halb hilft: Vergleiche beide Brüche mit einem Halb.',
    'frac.compare.step.below-half':
      'Ein Halb sind {h} von {b} Teilen. {f} hat nur {a} davon: {f} ist weniger als ein Halb.',
    'frac.compare.step.above-half':
      'Ein Halb sind {h} von {b} Teilen. {f} hat {a} davon: {f} ist mehr als ein Halb.',
    'frac.compare.step.common': 'Mache die Nenner gleich. Der kleinste gemeinsame Nenner ist {N}.',
    'frac.compare.step.expand': 'Erweitere: {eq}.',
    'frac.compare.step.largest': 'Mit gleichem Nenner: {list}. Am grössten ist {f}.',
    'frac.compare.step.result': 'Also: {rel}.',
    'frac.compare.step.larger': 'Also: {rel}. Grösser ist {f}.',
    'frac.compare.hint.same-den': 'Die Nenner sind gleich, also sind die Stücke gleich gross.',
    'frac.compare.hint.numerators': 'Vergleiche die Zähler {a} und {c}.',
    'frac.compare.hint.same-num': 'Die Zähler sind gleich. Welche Stücke sind grösser?',
    'frac.compare.hint.pieces': 'Je grösser der Nenner, desto kleiner die Stücke.',
    'frac.compare.hint.half': 'Vergleiche jeden Bruch mit einem Halb.',
    'frac.compare.hint.halves': 'Ein Halb sind {h} von {b} Teilen. Hat {f} mehr oder weniger?',
    'frac.compare.hint.common': 'Erweitere die Brüche auf denselben Nenner.',
    'frac.compare.hint.common-den': 'Ein gemeinsamer Nenner ist {N}.',
    'frac.compare.feedback.larger-den-larger':
      'Ein grösserer Nenner macht den Bruch nicht grösser: Die Stücke werden kleiner. Ein Fünftel ist kleiner als ein Drittel. Vergleiche mit gleichem Nenner.',
    'frac.compare.lesson.explain':
      'Was ist mehr, zwei Drittel oder drei Viertel? Die Stücke sind verschieden gross. Schneide beide in Zwölftel: {eq1} und {eq2}. Jetzt sind die Stücke gleich gross, und du zählst: {rel}.',
    'frac.equivalent.summary.expand': 'Erweitern',
    'frac.equivalent.summary.expand-rule':
      'Multipliziere Zähler und Nenner mit derselben Zahl. Die Stücke werden kleiner, es gibt mehr davon, und der Wert bleibt gleich.',
    'frac.equivalent.summary.expand-picture': 'Gleich viel, anders eingeteilt: {eq}.',
    'frac.equivalent.summary.reduce': 'Kürzen',
    'frac.equivalent.summary.reduce-rule':
      'Dividiere Zähler und Nenner durch dieselbe Zahl. Vollständig gekürzt ist ein Bruch, wenn nur noch 1 beide teilt. Am schnellsten geht es mit dem ggT.',
    'frac.equivalent.summary.compare': 'Vergleichen',
    'frac.equivalent.summary.compare-rule':
      'Gleicher Nenner: Vergleiche die Zähler. Gleicher Zähler: Der grössere Nenner gibt den kleineren Bruch. Sonst erweitere zuerst auf einen gemeinsamen Nenner.',
    'frac.equivalent.summary.compare-picture':
      'Zwei Drittel und drei Viertel in Zwölfteln: {eq1} und {eq2}.',
    'frac.equivalent.summary.words-note':
      'Kürzen macht einen Bruch nicht kleiner und Erweitern nicht grösser: Nur die Zahlen ändern sich, der Wert bleibt.',
    'frac.equivalent.word.equivalent': 'gleichwertig',
    'frac.equivalent.word.equivalent.meaning':
      'Zwei Brüche sind gleichwertig, wenn sie gleich viel sind, zum Beispiel drei Viertel und sechs Achtel.',
    'frac.equivalent.word.expand': 'erweitern',
    'frac.equivalent.word.expand.meaning': 'Zähler und Nenner mit derselben Zahl multiplizieren.',
    'frac.equivalent.word.reduce': 'kürzen',
    'frac.equivalent.word.reduce.meaning': 'Zähler und Nenner durch dieselbe Zahl dividieren.',
    'frac.equivalent.word.reduced': 'vollständig gekürzt',
    'frac.equivalent.word.reduced.meaning':
      'So weit gekürzt, dass nur noch 1 Zähler und Nenner teilt.',
    'frac.equivalent.word.common-den': 'gemeinsamer Nenner',
    'frac.equivalent.word.common-den.meaning':
      'Ein Nenner, auf den man beide Brüche erweitern kann.',
    'frac.equivalent.word.gcd': 'ggT',
    'frac.equivalent.word.gcd.spoken': 'grösster gemeinsamer Teiler',
    'frac.equivalent.word.gcd.meaning':
      'Der grösste gemeinsame Teiler: die grösste Zahl, die beide Zahlen teilt.',
    'frac.equivalent.use.everyday': 'Im Alltag',
    'frac.equivalent.use.bus':
      'Der Bus fährt alle 20 Minuten. 20 von 60 Minuten sind {eq} Stunde: Es kommen 3 Busse pro Stunde.',
    'frac.equivalent.use.throws':
      'Eine Basketballspielerin vergleicht ihre eigenen Freiwürfe. In der ersten Woche trifft sie 18 von 24, in der zweiten 14 von 20. Gleiche Nenner helfen: {eq} und {rel}. Die erste Woche war besser.',
    'frac.equivalent.use.plan.who': 'Zeichnerin EFZ, Fachrichtung Architektur',
    'frac.equivalent.use.plan':
      'Für ein Detail wählt sie zwischen den Massstäben 1:50 und 1:100. Weil {rel}, ist eine Wand von 1 m im Plan 1:50 2 cm lang, im Plan 1:100 nur 1 cm.',
    'frac.equivalent.use.plan.slider': 'Wandlänge (m)',
    'frac.equivalent.use.plan.l50': 'Im Plan 1:50',
    'frac.equivalent.use.plan.l100': 'Im Plan 1:100',
    'frac.equivalent.use.video.who': 'Mediamatikerin EFZ',
    'frac.equivalent.use.video':
      'Bevor sie zwei Videos zusammenschneidet, prüft sie das Seitenverhältnis (Breite durch Höhe): {eq}, genau wie {f}. Ein altes Video hat {eq2}, und {rel}: Es ist schmaler.',
    'frac.equivalent.use.video.slider': 'Breite (px)',
    'frac.equivalent.use.video.height': 'Höhe bei 16:9',

    'frac.expand.prompt.num': 'Ergänze den Zähler: {eq}',
    'frac.expand.prompt.num.spoken':
      'Erweitere {f}. Der neue Nenner ist {N}. Wie heisst der neue Zähler?',
    'frac.expand.prompt.den': 'Ergänze den Nenner: {eq}',
    'frac.expand.prompt.den.spoken':
      'Erweitere {f}. Der neue Zähler ist {M}. Wie heisst der neue Nenner?',
    'frac.expand.step.factor': 'Von {from} zu {to}: {eq}. Du erweiterst mit {k}.',
    'frac.expand.step.multiply': 'Multipliziere Zähler und Nenner mit {k}: {eq}',
    'frac.expand.hint.same': 'Zähler und Nenner werden mit derselben Zahl multipliziert.',
    'frac.expand.hint.factor': '{from} mal wie viel gibt {to}?',
    'frac.expand.feedback.den-only':
      'Du hast nur den Nenner verändert. Die Stücke werden kleiner, also braucht es mehr davon: Multipliziere auch den Zähler.',
    'frac.expand.feedback.additive':
      'Beim Erweitern wird multipliziert, nicht addiert. {from} mal wie viel gibt {to}?',
    'frac.expand.lesson.explain':
      'Erweitern heisst: Jedes Stück wird in gleich viele kleinere Stücke geschnitten. Es gibt mehr Stücke, aber es ist gleich viel: {eq}.',

    'frac.reduce.prompt': 'Kürze {f} vollständig.',
    'frac.reduce.step.gcd': 'Der ggT von {n} und {d} ist {g}.',
    'frac.reduce.step.gcd.spoken': 'Der grösste gemeinsame Teiler von {n} und {d} ist {g}.',
    'frac.reduce.step.divide': 'Dividiere Zähler und Nenner durch {g}: {eq}',
    'frac.reduce.hint.divide': 'Suche eine Zahl, durch die du Zähler und Nenner teilen kannst.',
    'frac.reduce.hint.gcd': 'Der grösste gemeinsame Teiler von {n} und {d} ist {g}.',
    'frac.reduce.feedback.one-part-only':
      'Beim Kürzen teilst du Zähler und Nenner durch dieselbe Zahl.',
    'frac.reduce.feedback.cancel-digits':
      'Kürzen heisst teilen, nicht Ziffern streichen. Durch welche Zahl kannst du {n} und {d} teilen?',
    'frac.reduce.lesson.explain':
      'Kürzen ist das Gegenteil: Gleich viele Stücke werden zu einem grösseren Stück zusammengefasst. Es gibt weniger, grössere Stücke: {eq}.',
  },
  'fr-CH': {
    'frac.compare.relation':
      '{a} {rel, select, lt {est plus petit que} gt {est plus grand que} other {est égal à}} {b}',
    'frac.compare.prompt.relation': `Compare {f} et {g}. Qu’est-ce qui est juste${NNBSP}?`,
    'frac.compare.prompt.larger': `Quelle fraction est la plus grande${NBSP}: {f} ou {g}${NNBSP}?`,
    'frac.compare.prompt.largest': `Quelle fraction est la plus grande${NNBSP}?`,
    'frac.compare.step.same-den': `Les deux fractions ont le dénominateur {d}${NBSP}: toutes les parts ont la même taille. Plus de parts, c’est plus.`,
    'frac.compare.step.numerators': `Compare les numérateurs${NBSP}: {rel}.`,
    'frac.compare.step.same-num': `Les deux fractions ont le numérateur {a}${NBSP}: autant de parts. Tout dépend de la taille des parts.`,
    'frac.compare.step.unit': `Plus il y a de parts, plus chaque part est petite${NBSP}: {rel}.`,
    'frac.compare.step.half':
      'Les dénominateurs sont différents. Compare chaque fraction avec un demi.',
    'frac.compare.step.below-half': `Un demi, ce sont {h} parts sur {b}. {f} n’en a que {a}${NBSP}: {f} est plus petit qu’un demi.`,
    'frac.compare.step.above-half': `Un demi, ce sont {h} parts sur {b}. {f} en a {a}${NBSP}: {f} est plus grand qu’un demi.`,
    'frac.compare.step.common':
      'Rends les dénominateurs égaux. Le plus petit dénominateur commun est {N}.',
    'frac.compare.step.expand': `Amplifie${NBSP}: {eq}.`,
    'frac.compare.step.largest': `Avec le même dénominateur${NBSP}: {list}. La plus grande est {f}.`,
    'frac.compare.step.result': `Donc${NBSP}: {rel}.`,
    'frac.compare.step.larger': `Donc${NBSP}: {rel}. La plus grande est {f}.`,
    'frac.compare.hint.same-den':
      'Les dénominateurs sont égaux, donc les parts ont la même taille.',
    'frac.compare.hint.numerators': 'Compare les numérateurs {a} et {c}.',
    'frac.compare.hint.same-num': `Les numérateurs sont égaux. Quelles parts sont les plus grandes${NNBSP}?`,
    'frac.compare.hint.pieces': 'Plus le dénominateur est grand, plus les parts sont petites.',
    'frac.compare.hint.half': 'Compare chaque fraction avec un demi.',
    'frac.compare.hint.halves': `Un demi, ce sont {h} parts sur {b}. Est-ce que {f} en a plus ou moins${NNBSP}?`,
    'frac.compare.hint.common': 'Amplifie les fractions au même dénominateur.',
    'frac.compare.hint.common-den': 'Un dénominateur commun est {N}.',
    'frac.compare.feedback.larger-den-larger': `Un plus grand dénominateur ne rend pas la fraction plus grande${NBSP}: les parts deviennent plus petites. Un cinquième est plus petit qu’un tiers. Compare avec le même dénominateur.`,
    'frac.compare.lesson.explain': `Qu’est-ce qui est plus, deux tiers ou trois quarts${NNBSP}? Les parts n’ont pas la même taille. Coupe-les toutes en douzièmes${NBSP}: {eq1} et {eq2}. Maintenant, les parts ont la même taille, et tu comptes${NBSP}: {rel}.`,
    'frac.equivalent.summary.expand': 'Amplifier',
    'frac.equivalent.summary.expand-rule':
      'Multiplie le numérateur et le dénominateur par le même nombre. Les parts deviennent plus petites, il y en a plus, et la valeur reste la même.',
    'frac.equivalent.summary.expand-picture': `La même quantité, partagée autrement${NBSP}: {eq}.`,
    'frac.equivalent.summary.reduce': 'Simplifier',
    'frac.equivalent.summary.reduce-rule':
      'Divise le numérateur et le dénominateur par le même nombre. Une fraction est irréductible quand seul 1 divise les deux. Le plus rapide est de diviser par le PGDC.',
    'frac.equivalent.summary.compare': 'Comparer',
    'frac.equivalent.summary.compare-rule': `Même dénominateur${NBSP}: compare les numérateurs. Même numérateur${NBSP}: le plus grand dénominateur donne la plus petite fraction. Sinon, amplifie d’abord à un dénominateur commun.`,
    'frac.equivalent.summary.compare-picture': `Deux tiers et trois quarts en douzièmes${NBSP}: {eq1} et {eq2}.`,
    'frac.equivalent.summary.words-note': `Simplifier ne rend pas une fraction plus petite, et amplifier ne la rend pas plus grande${NBSP}: seuls les nombres changent, la valeur reste.`,
    'frac.equivalent.word.equivalent': 'équivalent',
    'frac.equivalent.word.equivalent.meaning':
      'Deux fractions sont équivalentes si elles valent autant, par exemple trois quarts et six huitièmes.',
    'frac.equivalent.word.expand': 'amplifier',
    'frac.equivalent.word.expand.meaning':
      'Multiplier le numérateur et le dénominateur par le même nombre.',
    'frac.equivalent.word.reduce': 'simplifier',
    'frac.equivalent.word.reduce.meaning':
      'Diviser le numérateur et le dénominateur par le même nombre.',
    'frac.equivalent.word.reduced': 'irréductible',
    'frac.equivalent.word.reduced.meaning': `Simplifiée au maximum${NBSP}: seul 1 divise encore le numérateur et le dénominateur.`,
    'frac.equivalent.word.common-den': 'dénominateur commun',
    'frac.equivalent.word.common-den.meaning':
      'Un dénominateur auquel on peut amplifier les deux fractions.',
    'frac.equivalent.word.gcd': 'PGDC',
    'frac.equivalent.word.gcd.spoken': 'plus grand diviseur commun',
    'frac.equivalent.word.gcd.meaning': `Le plus grand diviseur commun${NBSP}: le plus grand nombre qui divise les deux nombres.`,
    'frac.equivalent.use.everyday': 'Au quotidien',
    'frac.equivalent.use.bus': `Le bus passe toutes les 20 minutes. 20 minutes sur 60, c’est {eq} d’heure${NBSP}: il passe 3 bus par heure.`,
    'frac.equivalent.use.throws': `Une joueuse de basket compare ses propres lancers francs. La première semaine, elle en réussit 18 sur 24, la deuxième 14 sur 20. Le même dénominateur aide${NBSP}: {eq} et {rel}. La première semaine était meilleure.`,
    'frac.equivalent.use.plan.who': 'Dessinatrice CFC, orientation architecture',
    'frac.equivalent.use.plan':
      'Pour un détail, elle choisit entre les échelles 1:50 et 1:100. Comme {rel}, un mur de 1 m mesure 2 cm sur le plan au 1:50, et seulement 1 cm sur le plan au 1:100.',
    'frac.equivalent.use.plan.slider': 'Longueur du mur (m)',
    'frac.equivalent.use.plan.l50': 'Sur le plan au 1:50',
    'frac.equivalent.use.plan.l100': 'Sur le plan au 1:100',
    'frac.equivalent.use.video.who': 'Médiamaticienne CFC',
    'frac.equivalent.use.video': `Avant de monter deux vidéos ensemble, elle vérifie le format (largeur sur hauteur)${NBSP}: {eq}, comme {f}. Une ancienne vidéo a {eq2}, et {rel}${NBSP}: elle est plus étroite.`,
    'frac.equivalent.use.video.slider': 'Largeur (px)',
    'frac.equivalent.use.video.height': 'Hauteur en 16:9',

    'frac.expand.prompt.num': `Complète le numérateur${NBSP}: {eq}`,
    'frac.expand.prompt.num.spoken': `Amplifie {f}. Le nouveau dénominateur est {N}. Quel est le nouveau numérateur${NNBSP}?`,
    'frac.expand.prompt.den': `Complète le dénominateur${NBSP}: {eq}`,
    'frac.expand.prompt.den.spoken': `Amplifie {f}. Le nouveau numérateur est {M}. Quel est le nouveau dénominateur${NNBSP}?`,
    'frac.expand.step.factor': `De {from} à {to}${NBSP}: {eq}. Tu amplifies par {k}.`,
    'frac.expand.step.multiply': `Multiplie le numérateur et le dénominateur par {k}${NBSP}: {eq}`,
    'frac.expand.hint.same': 'Le numérateur et le dénominateur sont multipliés par le même nombre.',
    'frac.expand.hint.factor': `{from} fois combien font {to}${NNBSP}?`,
    'frac.expand.feedback.den-only': `Tu n’as changé que le dénominateur. Les parts deviennent plus petites, il en faut donc davantage${NBSP}: multiplie aussi le numérateur.`,
    'frac.expand.feedback.additive': `Pour amplifier, on multiplie, on n’additionne pas. {from} fois combien font {to}${NNBSP}?`,
    'frac.expand.lesson.explain': `Amplifier, c’est couper chaque part en un même nombre de parts plus petites. Il y a plus de parts, mais la quantité reste la même${NBSP}: {eq}.`,

    'frac.reduce.prompt': 'Simplifie {f} le plus possible.',
    'frac.reduce.step.gcd': 'Le PGDC de {n} et de {d} est {g}.',
    'frac.reduce.step.gcd.spoken': 'Le plus grand diviseur commun de {n} et de {d} est {g}.',
    'frac.reduce.step.divide': `Divise le numérateur et le dénominateur par {g}${NBSP}: {eq}`,
    'frac.reduce.hint.divide':
      'Cherche un nombre qui divise à la fois le numérateur et le dénominateur.',
    'frac.reduce.hint.gcd': 'Le plus grand diviseur commun de {n} et de {d} est {g}.',
    'frac.reduce.feedback.one-part-only':
      'Pour simplifier, divise le numérateur et le dénominateur par le même nombre.',
    'frac.reduce.feedback.cancel-digits': `Simplifier, c’est diviser, pas barrer des chiffres. Par quel nombre peux-tu diviser {n} et {d}${NNBSP}?`,
    'frac.reduce.lesson.explain': `Simplifier, c’est l’inverse${NBSP}: on regroupe les parts en parts plus grandes. Il y a moins de parts, mais plus grandes${NBSP}: {eq}.`,
  },
  'it-CH': {
    'frac.compare.relation':
      '{a} {rel, select, lt {è minore di} gt {è maggiore di} other {è uguale a}} {b}',
    'frac.compare.prompt.relation': 'Confronta {f} e {g}. Che cosa è giusto?',
    'frac.compare.prompt.larger': 'Quale frazione è maggiore: {f} o {g}?',
    'frac.compare.prompt.largest': 'Quale frazione è la maggiore?',
    'frac.compare.step.same-den':
      'Le due frazioni hanno il denominatore {d}: tutte le parti sono uguali. Più parti sono di più.',
    'frac.compare.step.numerators': 'Confronta i numeratori: {rel}.',
    'frac.compare.step.same-num':
      'Le due frazioni hanno il numeratore {a}: lo stesso numero di parti. Conta la grandezza delle parti.',
    'frac.compare.step.unit': 'Più parti ci sono, più piccola è ogni parte: {rel}.',
    'frac.compare.step.half': 'I denominatori sono diversi. Confronta ogni frazione con un mezzo.',
    'frac.compare.step.below-half':
      'Un mezzo sono {h} parti su {b}. {f} ne ha solo {a}: {f} è minore di un mezzo.',
    'frac.compare.step.above-half':
      'Un mezzo sono {h} parti su {b}. {f} ne ha {a}: {f} è maggiore di un mezzo.',
    'frac.compare.step.common': 'Rendi uguali i denominatori. Il minimo denominatore comune è {N}.',
    'frac.compare.step.expand': 'Amplifica: {eq}.',
    'frac.compare.step.largest': 'Con lo stesso denominatore: {list}. La maggiore è {f}.',
    'frac.compare.step.result': 'Quindi: {rel}.',
    'frac.compare.step.larger': 'Quindi: {rel}. La maggiore è {f}.',
    'frac.compare.hint.same-den': 'I denominatori sono uguali, quindi le parti sono uguali.',
    'frac.compare.hint.numerators': 'Confronta i numeratori {a} e {c}.',
    'frac.compare.hint.same-num': 'I numeratori sono uguali. Quali parti sono più grandi?',
    'frac.compare.hint.pieces': 'Più grande è il denominatore, più piccole sono le parti.',
    'frac.compare.hint.half': 'Confronta ogni frazione con un mezzo.',
    'frac.compare.hint.halves': 'Un mezzo sono {h} parti su {b}. {f} ne ha di più o di meno?',
    'frac.compare.hint.common': 'Amplifica le frazioni allo stesso denominatore.',
    'frac.compare.hint.common-den': 'Un denominatore comune è {N}.',
    'frac.compare.feedback.larger-den-larger':
      'Un denominatore più grande non rende la frazione più grande: le parti diventano più piccole. Un quinto è minore di un terzo. Confronta con lo stesso denominatore.',
    'frac.compare.lesson.explain':
      'Che cosa è di più, due terzi o tre quarti? Le parti non sono uguali. Taglia tutto in dodicesimi: {eq1} e {eq2}. Ora le parti sono uguali e puoi contare: {rel}.',
    'frac.equivalent.summary.expand': 'Amplificare',
    'frac.equivalent.summary.expand-rule':
      'Moltiplica numeratore e denominatore per lo stesso numero. Le parti diventano più piccole, ce ne sono di più, e il valore resta uguale.',
    'frac.equivalent.summary.expand-picture': 'La stessa quantità, divisa in un altro modo: {eq}.',
    'frac.equivalent.summary.reduce': 'Semplificare',
    'frac.equivalent.summary.reduce-rule':
      'Dividi numeratore e denominatore per lo stesso numero. Una frazione è ridotta ai minimi termini quando solo 1 divide entrambi. Il modo più rapido è dividere per il MCD.',
    'frac.equivalent.summary.compare': 'Confrontare',
    'frac.equivalent.summary.compare-rule':
      'Stesso denominatore: confronta i numeratori. Stesso numeratore: il denominatore maggiore dà la frazione minore. Altrimenti amplifica prima a un denominatore comune.',
    'frac.equivalent.summary.compare-picture':
      'Due terzi e tre quarti in dodicesimi: {eq1} e {eq2}.',
    'frac.equivalent.summary.words-note':
      'Semplificare non rende una frazione più piccola e amplificare non la rende più grande: cambiano solo i numeri, il valore resta.',
    'frac.equivalent.word.equivalent': 'equivalente',
    'frac.equivalent.word.equivalent.meaning':
      'Due frazioni sono equivalenti se valgono lo stesso, per esempio tre quarti e sei ottavi.',
    'frac.equivalent.word.expand': 'amplificare',
    'frac.equivalent.word.expand.meaning':
      'Moltiplicare numeratore e denominatore per lo stesso numero.',
    'frac.equivalent.word.reduce': 'semplificare',
    'frac.equivalent.word.reduce.meaning':
      'Dividere numeratore e denominatore per lo stesso numero.',
    'frac.equivalent.word.reduced': 'ridotta ai minimi termini',
    'frac.equivalent.word.reduced.meaning':
      'Semplificata del tutto: solo 1 divide ancora numeratore e denominatore.',
    'frac.equivalent.word.common-den': 'denominatore comune',
    'frac.equivalent.word.common-den.meaning':
      'Un denominatore a cui si possono amplificare entrambe le frazioni.',
    'frac.equivalent.word.gcd': 'MCD',
    'frac.equivalent.word.gcd.spoken': 'massimo comune divisore',
    'frac.equivalent.word.gcd.meaning':
      'Il massimo comune divisore: il numero più grande che divide entrambi i numeri.',
    'frac.equivalent.use.everyday': 'Nella vita di tutti i giorni',
    'frac.equivalent.use.bus':
      'Il bus passa ogni 20 minuti. 20 minuti su 60 sono {eq} di ora: passano 3 bus all’ora.',
    'frac.equivalent.use.throws':
      'Una giocatrice di basket confronta i propri tiri liberi. La prima settimana ne segna 18 su 24, la seconda 14 su 20. Lo stesso denominatore aiuta: {eq} e {rel}. La prima settimana è andata meglio.',
    'frac.equivalent.use.plan.who': 'Disegnatrice AFC, indirizzo architettura',
    'frac.equivalent.use.plan':
      'Per un dettaglio sceglie tra le scale 1:50 e 1:100. Poiché {rel}, un muro di 1 m nel piano 1:50 è lungo 2 cm, nel piano 1:100 solo 1 cm.',
    'frac.equivalent.use.plan.slider': 'Lunghezza del muro (m)',
    'frac.equivalent.use.plan.l50': 'Nel piano 1:50',
    'frac.equivalent.use.plan.l100': 'Nel piano 1:100',
    'frac.equivalent.use.video.who': 'Mediamatica AFC',
    'frac.equivalent.use.video':
      'Prima di montare insieme due video controlla il formato (larghezza su altezza): {eq}, come {f}. Un vecchio video ha {eq2}, e {rel}: è più stretto.',
    'frac.equivalent.use.video.slider': 'Larghezza (px)',
    'frac.equivalent.use.video.height': 'Altezza in 16:9',

    'frac.expand.prompt.num': 'Completa il numeratore: {eq}',
    'frac.expand.prompt.num.spoken':
      'Amplifica {f}. Il nuovo denominatore è {N}. Qual è il nuovo numeratore?',
    'frac.expand.prompt.den': 'Completa il denominatore: {eq}',
    'frac.expand.prompt.den.spoken':
      'Amplifica {f}. Il nuovo numeratore è {M}. Qual è il nuovo denominatore?',
    'frac.expand.step.factor': 'Da {from} a {to}: {eq}. Amplifichi per {k}.',
    'frac.expand.step.multiply': 'Moltiplica numeratore e denominatore per {k}: {eq}',
    'frac.expand.hint.same': 'Numeratore e denominatore vengono moltiplicati per lo stesso numero.',
    'frac.expand.hint.factor': '{from} per quanto fa {to}?',
    'frac.expand.feedback.den-only':
      'Hai cambiato solo il denominatore. Le parti diventano più piccole, quindi ne servono di più: moltiplica anche il numeratore.',
    'frac.expand.feedback.additive':
      'Per amplificare si moltiplica, non si addiziona. {from} per quanto fa {to}?',
    'frac.expand.lesson.explain':
      'Amplificare significa dividere ogni parte in un uguale numero di parti più piccole. Le parti sono di più, ma la quantità resta la stessa: {eq}.',

    'frac.reduce.prompt': 'Semplifica {f} ai minimi termini.',
    'frac.reduce.step.gcd': 'Il MCD di {n} e {d} è {g}.',
    'frac.reduce.step.gcd.spoken': 'Il massimo comune divisore di {n} e {d} è {g}.',
    'frac.reduce.step.divide': 'Dividi numeratore e denominatore per {g}: {eq}',
    'frac.reduce.hint.divide': 'Cerca un numero che divide sia il numeratore sia il denominatore.',
    'frac.reduce.hint.gcd': 'Il massimo comune divisore di {n} e {d} è {g}.',
    'frac.reduce.feedback.one-part-only':
      'Per semplificare dividi numeratore e denominatore per lo stesso numero.',
    'frac.reduce.feedback.cancel-digits':
      'Semplificare vuol dire dividere, non cancellare cifre. Per quale numero puoi dividere {n} e {d}?',
    'frac.reduce.lesson.explain':
      'Semplificare è il contrario: si raggruppano le parti in parti più grandi. Le parti sono di meno, ma più grandi: {eq}.',
  },
  en: {
    'frac.compare.relation':
      '{a} {rel, select, lt {is less than} gt {is greater than} other {is equal to}} {b}',
    'frac.compare.prompt.relation': 'Compare {f} and {g}. Which is true?',
    'frac.compare.prompt.larger': 'Which fraction is larger: {f} or {g}?',
    'frac.compare.prompt.largest': 'Which fraction is the largest?',
    'frac.compare.step.same-den':
      'Both fractions have the denominator {d}: all pieces are the same size. More pieces means more.',
    'frac.compare.step.numerators': 'Compare the numerators: {rel}.',
    'frac.compare.step.same-num':
      'Both fractions have the numerator {a}: the same number of pieces. What counts is the size of the pieces.',
    'frac.compare.step.unit': 'The more parts, the smaller each part: {rel}.',
    'frac.compare.step.half':
      'The denominators are different. Compare each fraction with one half.',
    'frac.compare.step.below-half':
      'One half is {h} of {b} parts. {f} has only {a}: {f} is less than one half.',
    'frac.compare.step.above-half':
      'One half is {h} of {b} parts. {f} has {a}: {f} is more than one half.',
    'frac.compare.step.common':
      'Make the denominators equal. The lowest common denominator is {N}.',
    'frac.compare.step.expand': 'Expand: {eq}.',
    'frac.compare.step.largest': 'With the same denominator: {list}. The largest is {f}.',
    'frac.compare.step.result': 'So: {rel}.',
    'frac.compare.step.larger': 'So: {rel}. The larger one is {f}.',
    'frac.compare.hint.same-den': 'The denominators are equal, so the pieces are the same size.',
    'frac.compare.hint.numerators': 'Compare the numerators {a} and {c}.',
    'frac.compare.hint.same-num': 'The numerators are equal. Which pieces are bigger?',
    'frac.compare.hint.pieces': 'The larger the denominator, the smaller the pieces.',
    'frac.compare.hint.half': 'Compare each fraction with one half.',
    'frac.compare.hint.halves': 'One half is {h} of {b} parts. Does {f} have more or fewer?',
    'frac.compare.hint.common': 'Expand the fractions to the same denominator.',
    'frac.compare.hint.common-den': 'A common denominator is {N}.',
    'frac.compare.feedback.larger-den-larger':
      'A larger denominator does not make the fraction larger: the pieces get smaller. One fifth is less than one third. Compare with the same denominator.',
    'frac.compare.lesson.explain':
      'Which is more, two thirds or three quarters? The pieces are not the same size. Cut both into twelfths: {eq1} and {eq2}. Now the pieces are the same size, and you count: {rel}.',
    'frac.equivalent.summary.expand': 'Expanding',
    'frac.equivalent.summary.expand-rule':
      'Multiply the numerator and the denominator by the same number. The pieces get smaller, there are more of them, and the value stays the same.',
    'frac.equivalent.summary.expand-picture': 'The same amount, cut differently: {eq}.',
    'frac.equivalent.summary.reduce': 'Reducing',
    'frac.equivalent.summary.reduce-rule':
      'Divide the numerator and the denominator by the same number. A fraction is fully reduced when only 1 divides both. The quickest way is to divide by the gcd.',
    'frac.equivalent.summary.compare': 'Comparing',
    'frac.equivalent.summary.compare-rule':
      'Same denominator: compare the numerators. Same numerator: the larger denominator gives the smaller fraction. Otherwise, first expand to a common denominator.',
    'frac.equivalent.summary.compare-picture':
      'Two thirds and three quarters in twelfths: {eq1} and {eq2}.',
    'frac.equivalent.summary.words-note':
      'Reducing does not make a fraction smaller, and expanding does not make it larger: only the numbers change, the value stays.',
    'frac.equivalent.word.equivalent': 'equivalent',
    'frac.equivalent.word.equivalent.meaning':
      'Two fractions are equivalent if they are the same amount, for example three quarters and six eighths.',
    'frac.equivalent.word.expand': 'to expand',
    'frac.equivalent.word.expand.meaning':
      'To multiply the numerator and the denominator by the same number.',
    'frac.equivalent.word.reduce': 'to reduce',
    'frac.equivalent.word.reduce.meaning':
      'To divide the numerator and the denominator by the same number.',
    'frac.equivalent.word.reduced': 'fully reduced',
    'frac.equivalent.word.reduced.meaning':
      'Reduced as far as possible: only 1 still divides the numerator and the denominator.',
    'frac.equivalent.word.common-den': 'common denominator',
    'frac.equivalent.word.common-den.meaning': 'A denominator both fractions can be expanded to.',
    'frac.equivalent.word.gcd': 'gcd',
    'frac.equivalent.word.gcd.spoken': 'greatest common divisor',
    'frac.equivalent.word.gcd.meaning':
      'The greatest common divisor: the largest number that divides both numbers.',
    'frac.equivalent.use.everyday': 'In everyday life',
    'frac.equivalent.use.bus':
      'The bus runs every 20 minutes. 20 of 60 minutes is {eq} of an hour: 3 buses come every hour.',
    'frac.equivalent.use.throws':
      'A basketball player compares her own free throws. In the first week she scores 18 of 24, in the second 14 of 20. The same denominator helps: {eq} and {rel}. The first week was better.',
    'frac.equivalent.use.plan.who': 'Draughtswoman (EFZ), architecture',
    'frac.equivalent.use.plan':
      'For a detail she chooses between the scales 1:50 and 1:100. Since {rel}, a wall of 1 m is 2 cm long on the 1:50 plan and only 1 cm on the 1:100 plan.',
    'frac.equivalent.use.plan.slider': 'Wall length (m)',
    'frac.equivalent.use.plan.l50': 'On the 1:50 plan',
    'frac.equivalent.use.plan.l100': 'On the 1:100 plan',
    'frac.equivalent.use.video.who': 'Mediamatician (EFZ)',
    'frac.equivalent.use.video':
      'Before she cuts two videos together, she checks the aspect ratio (width over height): {eq}, like {f}. An old video has {eq2}, and {rel}: it is narrower.',
    'frac.equivalent.use.video.slider': 'Width (px)',
    'frac.equivalent.use.video.height': 'Height at 16:9',

    'frac.expand.prompt.num': 'Fill in the numerator: {eq}',
    'frac.expand.prompt.num.spoken':
      'Expand {f}. The new denominator is {N}. What is the new numerator?',
    'frac.expand.prompt.den': 'Fill in the denominator: {eq}',
    'frac.expand.prompt.den.spoken':
      'Expand {f}. The new numerator is {M}. What is the new denominator?',
    'frac.expand.step.factor': 'From {from} to {to}: {eq}. You expand by {k}.',
    'frac.expand.step.multiply': 'Multiply the numerator and the denominator by {k}: {eq}',
    'frac.expand.hint.same': 'The numerator and the denominator are multiplied by the same number.',
    'frac.expand.hint.factor': '{from} times what makes {to}?',
    'frac.expand.feedback.den-only':
      'You only changed the denominator. The pieces get smaller, so you need more of them: multiply the numerator too.',
    'frac.expand.feedback.additive':
      'Expanding means multiplying, not adding. {from} times what makes {to}?',
    'frac.expand.lesson.explain':
      'Expanding means cutting every piece into the same number of smaller pieces. There are more pieces, but the amount stays the same: {eq}.',

    'frac.reduce.prompt': 'Reduce {f} to lowest terms.',
    'frac.reduce.step.gcd': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.step.gcd.spoken': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.step.divide': 'Divide the numerator and the denominator by {g}: {eq}',
    'frac.reduce.hint.divide':
      'Look for a number that divides both the numerator and the denominator.',
    'frac.reduce.hint.gcd': 'The greatest common divisor of {n} and {d} is {g}.',
    'frac.reduce.feedback.one-part-only':
      'To reduce, divide the numerator and the denominator by the same number.',
    'frac.reduce.feedback.cancel-digits':
      'Reducing means dividing, not crossing out digits. Which number divides both {n} and {d}?',
    'frac.reduce.lesson.explain':
      'Reducing is the reverse: pieces are grouped into bigger pieces. There are fewer, bigger pieces: {eq}.',
  },
  rm: {
    'frac.compare.relation':
      '{a} {rel, select, lt {è pli pitschen che} gt {è pli grond che} other {è tuttina grond sco}} {b}',
    'frac.compare.prompt.relation': 'Cumpareglia {f} e {g}. Tge è endretg?',
    'frac.compare.prompt.larger': 'Tge fracziun è pli gronda: {f} u {g}?',
    'frac.compare.prompt.largest': 'Tge fracziun è la pli gronda?',
    'frac.compare.step.same-den':
      'Omaduas fracziuns han il numnader {d}: Tut ils tocs èn egualmain gronds. Dapli tocs èn dapli.',
    'frac.compare.step.numerators': 'Cumpareglia ils dumbraders: {rel}.',
    'frac.compare.step.same-num':
      'Omaduas fracziuns han il dumbrader {a}: tuttina blers tocs. I dependa da la grondezza dals tocs.',
    'frac.compare.step.unit': 'Tant dapli parts, tant pli pitschna è mintga part: {rel}.',
    'frac.compare.step.half':
      'Ils numnaders èn differents. Cumpareglia mintga fracziun cun in mez.',
    'frac.compare.step.below-half':
      'In mez èn {h} da {b} parts. {f} ha mo {a}: {f} è main ch’in mez.',
    'frac.compare.step.above-half':
      'In mez èn {h} da {b} parts. {f} ha {a}: {f} è dapli ch’in mez.',
    'frac.compare.step.common':
      'Fa ils numnaders eguals. Il pli pitschen numnader cuminaivel è {N}.',
    'frac.compare.step.expand': 'Extenda: {eq}.',
    'frac.compare.step.largest': 'Cun il medem numnader: {list}. La pli gronda è {f}.',
    'frac.compare.step.result': 'Pia: {rel}.',
    'frac.compare.step.larger': 'Pia: {rel}. La pli gronda è {f}.',
    'frac.compare.hint.same-den': 'Ils numnaders èn eguals, pia èn ils tocs egualmain gronds.',
    'frac.compare.hint.numerators': 'Cumpareglia ils dumbraders {a} e {c}.',
    'frac.compare.hint.same-num': 'Ils dumbraders èn eguals. Tge tocs èn pli gronds?',
    'frac.compare.hint.pieces': 'Tant pli grond il numnader, tant pli pitschens ils tocs.',
    'frac.compare.hint.half': 'Cumpareglia mintga fracziun cun in mez.',
    'frac.compare.hint.halves': 'In mez èn {h} da {b} parts. Ha {f} dapli u main?',
    'frac.compare.hint.common': 'Extenda las fracziuns al medem numnader.',
    'frac.compare.hint.common-den': 'In numnader cuminaivel è {N}.',
    'frac.compare.feedback.larger-den-larger':
      'In numnader pli grond na fa betg la fracziun pli gronda: Ils tocs vegnan pli pitschens. In tschintgavel è pli pitschen ch’in terz. Cumpareglia cun il medem numnader.',
    'frac.compare.lesson.explain':
      'Tge è dapli, dus terzs u trais quarts? Ils tocs n’èn betg egualmain gronds. Taglia tut en dudeschavels: {eq1} e {eq2}. Ussa èn ils tocs egualmain gronds, e ti dumbras: {rel}.',
    'frac.equivalent.summary.expand': 'Extender',
    'frac.equivalent.summary.expand-rule':
      'Multiplitgescha dumbrader e numnader cun il medem dumber. Ils tocs vegnan pli pitschens, i dat dapli, e la valur resta la medema.',
    'frac.equivalent.summary.expand-picture': 'Tuttina bler, auter partì: {eq}.',
    'frac.equivalent.summary.reduce': 'Scursanir',
    'frac.equivalent.summary.reduce-rule':
      'Dividescha dumbrader e numnader tras il medem dumber. Ina fracziun è scursanida cumplettamain, sche mo 1 parta omadus. Il pli svelt va quai cun il pli grond divisur cuminaivel.',
    'frac.equivalent.summary.compare': 'Cumparegliar',
    'frac.equivalent.summary.compare-rule':
      'Medem numnader: Cumpareglia ils dumbraders. Medem dumbrader: Il numnader pli grond dat la fracziun pli pitschna. Uschiglio extenda l’emprim sin in numnader cuminaivel.',
    'frac.equivalent.summary.compare-picture':
      'Dus terzs e trais quarts en dudeschavels: {eq1} e {eq2}.',
    'frac.equivalent.summary.words-note':
      'Scursanir na fa betg ina fracziun pli pitschna ed extender betg pli gronda: Mo ils dumbers sa midan, la valur resta.',
    'frac.equivalent.word.equivalent': 'equivalent',
    'frac.equivalent.word.equivalent.meaning':
      'Duas fracziuns èn equivalentas, sch’ellas valan tuttina bler, per exempel trais quarts e sis otgavels.',
    'frac.equivalent.word.expand': 'extender',
    'frac.equivalent.word.expand.meaning': 'Multiplitgar dumbrader e numnader cun il medem dumber.',
    'frac.equivalent.word.reduce': 'scursanir',
    'frac.equivalent.word.reduce.meaning': 'Divider dumbrader e numnader tras il medem dumber.',
    'frac.equivalent.word.reduced': 'scursanì cumplettamain',
    'frac.equivalent.word.reduced.meaning':
      'Uschè scursanì che mo 1 parta anc dumbrader e numnader.',
    'frac.equivalent.word.common-den': 'numnader cuminaivel',
    'frac.equivalent.word.common-den.meaning':
      'In numnader, sin il qual ins po extender omaduas fracziuns.',
    'frac.equivalent.word.gcd': 'il pli grond divisur cuminaivel',
    'frac.equivalent.word.gcd.spoken': 'il pli grond divisur cuminaivel',
    'frac.equivalent.word.gcd.meaning': 'Il pli grond dumber che parta omadus dumbers.',
    'frac.equivalent.use.everyday': 'En il mintgadi',
    'frac.equivalent.use.bus':
      'Il bus passa mintga 20 minutas. 20 da 60 minutas èn {eq} d’ura: I passan 3 bus per ura.',
    'frac.equivalent.use.throws':
      'Ina giugadra da basketball cumpareglia ses agens trairs libers. L’emprima emna fa ella 18 da 24, la segunda 14 da 20. Il medem numnader gida: {eq} e {rel}. L’emprima emna è stada meglra.',
    'frac.equivalent.use.plan.who': 'Dissegnadra EFZ, architectura',
    'frac.equivalent.use.plan':
      'Per in detagl tscherna ella tranter las scalas 1:50 ed 1:100. Perquai che {rel}, è in mir dad 1 m 2 cm lung sin il plan 1:50 e mo 1 cm sin il plan 1:100.',
    'frac.equivalent.use.plan.slider': 'Lunghezza dal mir (m)',
    'frac.equivalent.use.plan.l50': 'Sin il plan 1:50',
    'frac.equivalent.use.plan.l100': 'Sin il plan 1:100',
    'frac.equivalent.use.video.who': 'Mediamaticra EFZ',
    'frac.equivalent.use.video':
      'Avant che metter ensemen dus videos controllescha ella il format (ladezza tras autezza): {eq}, sco {f}. In video vegl ha {eq2}, e {rel}: El è pli stretg.',
    'frac.equivalent.use.video.slider': 'Ladezza (px)',
    'frac.equivalent.use.video.height': 'Autezza cun 16:9',

    'frac.expand.prompt.num': 'Cumpletta il dumbrader: {eq}',
    'frac.expand.prompt.num.spoken': 'Extenda {f}. Il nov numnader è {N}. Tge è il nov dumbrader?',
    'frac.expand.prompt.den': 'Cumpletta il numnader: {eq}',
    'frac.expand.prompt.den.spoken': 'Extenda {f}. Il nov dumbrader è {M}. Tge è il nov numnader?',
    'frac.expand.step.factor': 'Da {from} a {to}: {eq}. Ti extendas cun {k}.',
    'frac.expand.step.multiply': 'Multiplitgescha dumbrader e numnader cun {k}: {eq}',
    'frac.expand.hint.same': 'Dumbrader e numnader vegnan multiplitgads cun il medem dumber.',
    'frac.expand.hint.factor': '{from} giada quant dat {to}?',
    'frac.expand.feedback.den-only':
      'Ti has midà mo il numnader. Las parts daventan pli pitschnas, perquai dovri dapli: multiplitgescha era il dumbrader.',
    'frac.expand.feedback.additive':
      'Cun extender vegni multiplitgà, betg addì. {from} giada quant dat {to}?',
    'frac.expand.lesson.explain':
      'Extender vul dir: mintga part vegn tagliada en il medem dumber da parts pli pitschnas. I dat dapli parts, ma la quantitad resta la medema: {eq}.',

    'frac.reduce.prompt': 'Scursanescha {f} dal tuttafatg.',
    'frac.reduce.step.gcd': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.step.gcd.spoken': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.step.divide': 'Dividescha dumbrader e numnader tras {g}: {eq}',
    'frac.reduce.hint.divide': 'Tschertga in dumber che divida dumbrader e numnader.',
    'frac.reduce.hint.gcd': 'Il pli grond divisur cuminaivel da {n} e {d} è {g}.',
    'frac.reduce.feedback.one-part-only':
      'Per scursanir dividas ti dumbrader e numnader tras il medem dumber.',
    'frac.reduce.feedback.cancel-digits':
      'Scursanir vul dir divider, betg stritgar cifras. Tras tge dumber pos ti divider {n} e {d}?',
    'frac.reduce.lesson.explain':
      'Scursanir è il cuntrari: las parts vegnan unidas en parts pli grondas. I dat damain parts, ma pli grondas: {eq}.',
  },
}
