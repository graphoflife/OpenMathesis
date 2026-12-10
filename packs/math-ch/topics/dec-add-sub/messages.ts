/**
 * Messages of the topic dec.add-sub (vocabulary: theory.md section 9).
 * Numbers reach the texts as arguments, so each locale writes its own decimal
 * separator. Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'dec.addsub.step.estimate': 'Überschlage zuerst: {est}',
    'dec.addsub.step.align':
      'Schreibe Punkt unter Punkt. So stehen gleiche Stellen untereinander: Einer unter Einern, Zehntel unter Zehnteln.',
    'dec.addsub.step.fill': 'Fülle leere Stellen mit 0: {list}.',
    'dec.addsub.padded': '{short} = {long}',
    'dec.addsub.padded.spoken': '{short} gleich {whole} Komma {digits}',
    'dec.addsub.step.add':
      'Addiere Stelle für Stelle von rechts nach links, wie bei ganzen Zahlen. Der Punkt im Ergebnis steht unter den anderen Punkten.',
    'dec.addsub.step.add-carry':
      'Addiere Stelle für Stelle von rechts nach links, wie bei ganzen Zahlen. Bei den Zehnteln gibt es {tenths} Zehntel, also {ones} Einer und {rest} Zehntel. Der Übertrag geht über den Punkt zu den Einern.',
    'dec.addsub.step.add-carry-whole':
      'Addiere Stelle für Stelle von rechts nach links, wie bei ganzen Zahlen. Bei den Zehnteln gibt es {tenths} Zehntel, also genau {ones} Einer. Der Übertrag geht über den Punkt zu den Einern.',
    'dec.addsub.step.sub':
      'Subtrahiere Stelle für Stelle von rechts nach links, wie bei ganzen Zahlen. Der Punkt im Ergebnis steht unter den anderen Punkten.',
    'dec.addsub.step.sub-exchange':
      'Subtrahiere Stelle für Stelle von rechts nach links, wie bei ganzen Zahlen. Bei den Zehnteln reicht es nicht: Entbündle 1 Einer in 10 Zehntel.',
    'dec.addsub.step.check': 'Probe mit der Addition: {eq}',
    'dec.addsub.hint.estimate': 'Überschlage zuerst: Das Ergebnis liegt etwa bei {approx}.',
    'dec.addsub.hint.align':
      'Schreibe Punkt unter Punkt. Dann rechnest du Stelle für Stelle wie mit ganzen Zahlen.',
    'dec.addsub.feedback.align-right':
      'Vergleiche mit dem Überschlag: Das Ergebnis liegt etwa bei {approx}. Gleiche Stellen gehören untereinander. Schreibe Punkt unter Punkt und fülle leere Stellen mit 0: {list}.',
    'dec.addsub.feedback.align-right-fill':
      'Gleiche Stellen gehören untereinander. Schreibe Punkt unter Punkt und fülle leere Stellen mit 0: {list}.',
    'dec.addsub.feedback.separate-parts':
      'Die Ziffern nach dem Punkt sind keine eigene Zahl: Es sind Zehntel, Hundertstel und so weiter. 10 Zehntel sind 1 Einer. Schreibe Punkt unter Punkt und rechne Stelle für Stelle.',
    'dec.addsub.feedback.empty-place-copied':
      'Wo keine Ziffer steht, steht eine 0: {list}. Von 0 kannst du erst subtrahieren, wenn du entbündelst.',
    'dec.addsub.feedback.smaller-from-larger':
      'In jeder Spalte rechnest du oben minus unten. Ist oben zu wenig, entbündelst du von der Stelle links davon, zum Beispiel 1 Einer in 10 Zehntel. Mache die Probe mit der Addition.',
    'dec.addsub.lesson.explain':
      'Bei Dezimalzahlen schreibst du Punkt unter Punkt. So stehen Zehntel unter Zehnteln und Hundertstel unter Hundertsteln. Eine leere Stelle zählt als 0: {fill}. Dann rechnest du wie mit ganzen Zahlen: {eq}.',
  },
  'fr-CH': {
    'dec.addsub.step.estimate': `Estime d’abord${NBSP}: {est}`,
    'dec.addsub.step.align': `Écris virgule sous virgule. Ainsi, les mêmes rangs sont alignés${NBSP}: les unités sous les unités, les dixièmes sous les dixièmes.`,
    'dec.addsub.step.fill': `Complète les rangs vides avec des 0${NBSP}: {list}.`,
    'dec.addsub.padded': '{short} = {long}',
    'dec.addsub.padded.spoken': '{short} égale {whole} virgule {digits}',
    'dec.addsub.step.add':
      'Additionne rang par rang, de droite à gauche, comme avec les nombres entiers. Dans le résultat, la virgule est sous les autres virgules.',
    'dec.addsub.step.add-carry': `Additionne rang par rang, de droite à gauche, comme avec les nombres entiers. Aux dixièmes, il y a {tenths} dixièmes${NBSP}: cela fait {ones, plural, one {# unité} other {# unités}} et {rest, plural, one {# dixième} other {# dixièmes}}. La retenue passe la virgule et va aux unités.`,
    'dec.addsub.step.add-carry-whole': `Additionne rang par rang, de droite à gauche, comme avec les nombres entiers. Aux dixièmes, il y a {tenths} dixièmes${NBSP}: cela fait exactement {ones, plural, one {# unité} other {# unités}}. La retenue passe la virgule et va aux unités.`,
    'dec.addsub.step.sub':
      'Soustrais rang par rang, de droite à gauche, comme avec les nombres entiers. Dans le résultat, la virgule est sous les autres virgules.',
    'dec.addsub.step.sub-exchange': `Soustrais rang par rang, de droite à gauche, comme avec les nombres entiers. Aux dixièmes, il n’y en a pas assez${NBSP}: échange 1 unité contre 10 dixièmes.`,
    'dec.addsub.step.check': `Vérifie avec une addition${NBSP}: {eq}`,
    'dec.addsub.hint.estimate': `Estime d’abord${NBSP}: le résultat est d’environ {approx}.`,
    'dec.addsub.hint.align':
      'Écris virgule sous virgule. Ensuite, calcule rang par rang comme avec les nombres entiers.',
    'dec.addsub.feedback.align-right': `Compare avec l’estimation${NBSP}: le résultat est d’environ {approx}. Les mêmes rangs vont l’un sous l’autre. Écris virgule sous virgule et complète les rangs vides avec des 0${NBSP}: {list}.`,
    'dec.addsub.feedback.align-right-fill': `Les mêmes rangs vont l’un sous l’autre. Écris virgule sous virgule et complète les rangs vides avec des 0${NBSP}: {list}.`,
    'dec.addsub.feedback.separate-parts': `Les chiffres après la virgule ne forment pas un nombre à part${NBSP}: ce sont des dixièmes, des centièmes, et ainsi de suite. 10 dixièmes font 1 unité. Écris virgule sous virgule et calcule rang par rang.`,
    'dec.addsub.feedback.empty-place-copied': `Là où il n’y a pas de chiffre, il y a un 0${NBSP}: {list}. Pour soustraire de 0, tu dois d’abord échanger.`,
    'dec.addsub.feedback.smaller-from-larger':
      'Dans chaque colonne, tu calcules le chiffre du haut moins celui du bas. S’il n’y en a pas assez en haut, échange avec le rang à gauche, par exemple 1 unité contre 10 dixièmes. Vérifie avec une addition.',
    'dec.addsub.lesson.explain': `Avec les nombres décimaux, tu écris virgule sous virgule. Ainsi, les dixièmes sont sous les dixièmes et les centièmes sous les centièmes. Un rang vide compte comme 0${NBSP}: {fill}. Ensuite, tu calcules comme avec les nombres entiers${NBSP}: {eq}.`,
  },
  'it-CH': {
    'dec.addsub.step.estimate': 'Fai prima una stima: {est}',
    'dec.addsub.step.align':
      'Scrivi virgola sotto virgola. Così le stesse posizioni stanno una sotto l’altra: unità sotto unità, decimi sotto decimi.',
    'dec.addsub.step.fill': 'Riempi le posizioni vuote con 0: {list}.',
    'dec.addsub.padded': '{short} = {long}',
    'dec.addsub.padded.spoken': '{short} uguale {whole} virgola {digits}',
    'dec.addsub.step.add':
      'Addiziona posizione per posizione, da destra a sinistra, come con i numeri interi. Nel risultato la virgola sta sotto le altre virgole.',
    'dec.addsub.step.add-carry':
      'Addiziona posizione per posizione, da destra a sinistra, come con i numeri interi. Nei decimi ci sono {tenths} decimi, cioè {ones} unità e {rest, plural, one {# decimo} other {# decimi}}. Il riporto passa la virgola e va alle unità.',
    'dec.addsub.step.add-carry-whole':
      'Addiziona posizione per posizione, da destra a sinistra, come con i numeri interi. Nei decimi ci sono {tenths} decimi, cioè esattamente {ones} unità. Il riporto passa la virgola e va alle unità.',
    'dec.addsub.step.sub':
      'Sottrai posizione per posizione, da destra a sinistra, come con i numeri interi. Nel risultato la virgola sta sotto le altre virgole.',
    'dec.addsub.step.sub-exchange':
      'Sottrai posizione per posizione, da destra a sinistra, come con i numeri interi. Nei decimi non basta: cambia 1 unità in 10 decimi.',
    'dec.addsub.step.check': 'Fai la prova con l’addizione: {eq}',
    'dec.addsub.hint.estimate': 'Fai prima una stima: il risultato è circa {approx}.',
    'dec.addsub.hint.align':
      'Scrivi virgola sotto virgola. Poi calcola posizione per posizione come con i numeri interi.',
    'dec.addsub.feedback.align-right':
      'Confronta con la stima: il risultato è circa {approx}. Le stesse posizioni vanno una sotto l’altra. Scrivi virgola sotto virgola e riempi le posizioni vuote con 0: {list}.',
    'dec.addsub.feedback.align-right-fill':
      'Le stesse posizioni vanno una sotto l’altra. Scrivi virgola sotto virgola e riempi le posizioni vuote con 0: {list}.',
    'dec.addsub.feedback.separate-parts':
      'Le cifre dopo la virgola non sono un numero a sé: sono decimi, centesimi e così via. 10 decimi fanno 1 unità. Scrivi virgola sotto virgola e calcola posizione per posizione.',
    'dec.addsub.feedback.empty-place-copied':
      'Dove non c’è una cifra, c’è uno 0: {list}. Per sottrarre da 0 devi prima cambiare.',
    'dec.addsub.feedback.smaller-from-larger':
      'In ogni colonna calcoli la cifra sopra meno quella sotto. Se sopra non basta, cambia dalla posizione a sinistra, per esempio 1 unità in 10 decimi. Fai la prova con l’addizione.',
    'dec.addsub.lesson.explain':
      'Con i numeri decimali scrivi virgola sotto virgola. Così i decimi stanno sotto i decimi e i centesimi sotto i centesimi. Una posizione vuota vale 0: {fill}. Poi calcoli come con i numeri interi: {eq}.',
  },
  en: {
    'dec.addsub.step.estimate': 'Estimate first: {est}',
    'dec.addsub.step.align':
      'Write point under point. Then the same places line up: ones under ones, tenths under tenths.',
    'dec.addsub.step.fill': 'Fill empty places with 0: {list}.',
    'dec.addsub.padded': '{short} = {long}',
    'dec.addsub.padded.spoken': '{short} equals {whole} point {digits}',
    'dec.addsub.step.add':
      'Add place by place from right to left, as with whole numbers. The point in the result goes under the other points.',
    'dec.addsub.step.add-carry':
      'Add place by place from right to left, as with whole numbers. In the tenths there are {tenths} tenths: that is {ones, plural, one {# one} other {# ones}} and {rest, plural, one {# tenth} other {# tenths}}. The carry crosses the point to the ones.',
    'dec.addsub.step.add-carry-whole':
      'Add place by place from right to left, as with whole numbers. In the tenths there are {tenths} tenths: that is exactly {ones, plural, one {# one} other {# ones}}. The carry crosses the point to the ones.',
    'dec.addsub.step.sub':
      'Subtract place by place from right to left, as with whole numbers. The point in the result goes under the other points.',
    'dec.addsub.step.sub-exchange':
      'Subtract place by place from right to left, as with whole numbers. There are not enough tenths: exchange 1 one for 10 tenths.',
    'dec.addsub.step.check': 'Check by adding: {eq}',
    'dec.addsub.hint.estimate': 'Estimate first: the result is about {approx}.',
    'dec.addsub.hint.align':
      'Write point under point. Then work place by place as with whole numbers.',
    'dec.addsub.feedback.align-right':
      'Compare with the estimate: the result is about {approx}. The same places belong under each other. Write point under point and fill empty places with 0: {list}.',
    'dec.addsub.feedback.align-right-fill':
      'The same places belong under each other. Write point under point and fill empty places with 0: {list}.',
    'dec.addsub.feedback.separate-parts':
      'The digits after the point are not a separate number: they are tenths, hundredths and so on. 10 tenths make 1 one. Write point under point and work place by place.',
    'dec.addsub.feedback.empty-place-copied':
      'Where there is no digit, there is a 0: {list}. To subtract from 0, exchange first.',
    'dec.addsub.feedback.smaller-from-larger':
      'In each column you work out top minus bottom. If the top is too small, exchange from the place to the left, for example 1 one for 10 tenths. Check by adding.',
    'dec.addsub.lesson.explain':
      'With decimals you write point under point. Then tenths stand under tenths and hundredths under hundredths. An empty place counts as 0: {fill}. Then you work as with whole numbers: {eq}.',
  },
  rm: {
    'dec.addsub.step.estimate': 'Stima l’emprim: {est}',
    'dec.addsub.step.align':
      'Scriva punct sut punct. Uschia stattan las medemas posiziuns ina sut l’autra: unitads sut unitads, dieschavels sut dieschavels.',
    'dec.addsub.step.fill': 'Emplenescha las posiziuns vidas cun 0: {list}.',
    'dec.addsub.padded': '{short} = {long}',
    'dec.addsub.padded.spoken': '{short} egual {whole} comma {digits}',
    'dec.addsub.step.add':
      'Addescha posiziun per posiziun da dretga a sanestra, sco cun dumbers entirs. Il punct dal resultat stat sut ils auters puncts.',
    'dec.addsub.step.add-carry':
      'Addescha posiziun per posiziun da dretga a sanestra, sco cun dumbers entirs. Tar ils dieschavels datti {tenths} dieschavels, pia {ones, plural, one {# unitad} other {# unitads}} e {rest, plural, one {# dieschavel} other {# dieschavels}}. Il transport va sur il punct tar las unitads.',
    'dec.addsub.step.add-carry-whole':
      'Addescha posiziun per posiziun da dretga a sanestra, sco cun dumbers entirs. Tar ils dieschavels datti {tenths} dieschavels, pia exactamain {ones, plural, one {# unitad} other {# unitads}}. Il transport va sur il punct tar las unitads.',
    'dec.addsub.step.sub':
      'Subtrahescha posiziun per posiziun da dretga a sanestra, sco cun dumbers entirs. Il punct dal resultat stat sut ils auters puncts.',
    'dec.addsub.step.sub-exchange':
      'Subtrahescha posiziun per posiziun da dretga a sanestra, sco cun dumbers entirs. Tar ils dieschavels na basta quai betg: barata 1 unitad en 10 dieschavels.',
    'dec.addsub.step.check': 'Controlla cun l’addiziun: {eq}',
    'dec.addsub.hint.estimate': 'Stima l’emprim: il resultat è var {approx}.',
    'dec.addsub.hint.align':
      'Scriva punct sut punct. Lura quinta posiziun per posiziun sco cun dumbers entirs.',
    'dec.addsub.feedback.align-right':
      'Cumpareglia cun la stima: il resultat è var {approx}. Las medemas posiziuns tutgan ina sut l’autra. Scriva punct sut punct ed emplenescha las posiziuns vidas cun 0: {list}.',
    'dec.addsub.feedback.align-right-fill':
      'Las medemas posiziuns tutgan ina sut l’autra. Scriva punct sut punct ed emplenescha las posiziuns vidas cun 0: {list}.',
    'dec.addsub.feedback.separate-parts':
      'Las cifras suenter il punct n’èn betg in agen dumber: quai èn dieschavels, tschientavels e uschia vinavant. 10 dieschavels èn 1 unitad. Scriva punct sut punct e quinta posiziun per posiziun.',
    'dec.addsub.feedback.empty-place-copied':
      'Nua che na stat nagina cifra, stat in 0: {list}. Per subtrahar da 0 stos ti l’emprim barattar.',
    'dec.addsub.feedback.smaller-from-larger':
      'En mintga colonna quintas ti sura minus sut. Sche sura n’è betg avunda, barata cun la posiziun a sanestra, per exempel 1 unitad en 10 dieschavels. Controlla cun l’addiziun.',
    'dec.addsub.lesson.explain':
      'Cun dumbers decimals scrivas ti punct sut punct. Uschia stattan ils dieschavels sut ils dieschavels ed ils tschientavels sut ils tschientavels. Ina posiziun vida vala 0: {fill}. Lura quintas ti sco cun dumbers entirs: {eq}.',
  },
}
