/**
 * Messages of data.statistics (vocabulary: theory.md section 9). CLAUDE.md: never ß; French NNBSP
 * before ? ! ; and NBSP before :. Decimals in texts follow NOTATION (comma in fr-CH and it-CH).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'data.statistics.list-sep': ', ',
    'data.statistics.unknown': 'ein unbekannter Wert',
    'data.statistics.day': '{i, select, 1 {Mo} 2 {Di} 3 {Mi} 4 {Do} 5 {Fr} 6 {Sa} other {So}}',
    'data.statistics.cat':
      '{ctx, select, goals {Spiel {i}} points {Spiel {i}} apples {Baum {i}} sunflowers {Blume {i}} jump {Versuch {i}} sprint {Lauf {i}} other {{i}}}',
    'data.statistics.head':
      '{ctx, select, towers {Turm} goals {Spiel} points {Spiel} apples {Baum} sunflowers {Blume} jump {Versuch} sprint {Lauf} other {Tag}}',
    'data.statistics.vhead':
      '{ctx, select, towers {Würfel} goals {Tore} points {Punkte} apples {Äpfel} sunflowers {Höhe (cm)} jump {Weite (m)} sprint {Zeit (s)} rain {Regen (mm)} reading {Minuten} other {Temp. (°C)}}',
    'data.statistics.data':
      '{ctx, select, towers {Die Türme sind {list} Würfel hoch.} goals {Tore pro Spiel: {list}.} rain {Regen pro Tag in mm: {list}.} reading {Lesezeit pro Tag in Minuten: {list}.} apples {Äpfel pro Baum in einem Hochstamm-Obstgarten: {list}.} sunflowers {Höhe der Sonnenblumen in cm: {list}.} points {Punkte pro Unihockeyspiel: {list}.} jump {Weitsprünge am Sporttag in m: {list}.} sprint {Laufzeiten über 60 m in Sekunden: {list}.} other {Höchsttemperaturen in Lugano in °C: {list}.}}',
    'data.statistics.unit.cubes': 'Würfel',
    'data.statistics.unit.mm': 'mm',
    'data.statistics.unit.min': 'min',
    'data.statistics.unit.cm': 'cm',
    'data.statistics.unit.m': 'm',
    'data.statistics.unit.s': 's',
    'data.statistics.unit.deg': '°C',

    'data.mean.prompt': '{data} Wie gross ist der Mittelwert?',
    'data.mean.prompt.towers':
      'Gleiche die Türme aus, bis alle gleich hoch sind. Wie viele Würfel hat dann jeder Turm?',
    'data.mean.prompt.chart':
      '{ctx, select, goals {Das Diagramm zeigt die Tore pro Spiel.} rain {Das Diagramm zeigt den Regen pro Tag in mm.} apples {Das Diagramm zeigt die Äpfel pro Baum.} other {Das Diagramm zeigt die Punkte pro Spiel.}} Wie gross ist der Mittelwert?',
    'data.mean.prompt.table':
      '{ctx, select, goals {Die Tabelle zeigt die Tore pro Spiel.} rain {Die Tabelle zeigt den Regen pro Tag in mm.} apples {Die Tabelle zeigt die Äpfel pro Baum.} other {Die Tabelle zeigt die Punkte pro Spiel.}} Wie gross ist der Mittelwert?',
    'data.mean.prompt.missing': '{data} Der Mittelwert ist {mean}. Welcher Wert fehlt?',
    'data.mean.prompt.groups':
      'Am Sporttag springt Gruppe A im Mittel {m1} m weit, Gruppe B {m2} m. Gruppe A hat {c1} Kinder, Gruppe B hat {c2}. Wie weit springen alle {total} Kinder im Mittel?',
    'data.mean.step.sum': 'Addiere alle {n} Werte: {eq}.',
    'data.mean.step.zeros': 'Auch die Werte 0 zählen mit: Es sind {n} Werte.',
    'data.mean.step.divide': 'Teile die Summe durch die Anzahl Werte: {eq}.',
    'data.mean.step.evened':
      'Ausgeglichen ist jeder Turm {mean} Würfel hoch. Der Mittelwert ist {mean}.',
    'data.mean.step.check':
      'Kontrolle: Der Mittelwert {mean} liegt zwischen dem kleinsten Wert {min} und dem grössten Wert {max}.',
    'data.mean.step.total': '{n} Werte mit dem Mittelwert {mean} ergeben zusammen {eq}.',
    'data.mean.step.known': 'Die bekannten Werte ergeben zusammen {eq}.',
    'data.mean.step.missing': 'Es fehlt {eq}.',
    'data.mean.step.group': 'Gruppe {g} zusammen: {eq}.',
    'data.mean.step.all': 'Alle {total} Kinder zusammen: {eq}.',
    'data.mean.hint.towers': 'Nimm Würfel von den hohen Türmen und setze sie auf die tiefen.',
    'data.mean.hint.rule': 'Addiere alle Werte und teile durch die Anzahl Werte.',
    'data.mean.hint.sum': 'Es sind {n} Werte. Ihre Summe ist {sum}.',
    'data.mean.hint.total': 'Wie gross muss die Summe aller Werte sein?',
    'data.mean.hint.total-value': '{n} Werte mit dem Mittelwert {mean} ergeben zusammen {total}.',
    'data.mean.hint.groups':
      'Rechne zuerst aus, wie weit jede Gruppe zusammen springt. Teile dann durch alle Kinder.',
    'data.mean.hint.group': 'Gruppe A: {c} Kinder mal {m} m sind {s} m.',
    'data.mean.feedback.sum-only':
      'Das ist die Summe. Teile die {sum} noch gerecht auf alle {n} Werte auf.',
    'data.mean.feedback.zero-skipped':
      'Die Werte 0 zählen auch: Ein Spiel ohne Tor ist trotzdem ein Spiel. Teile durch alle {n} Werte.',
    'data.mean.feedback.wrong-count':
      'Zähle die Werte noch einmal: Es sind {n}. Nummeriere sie beim Addieren.',
    'data.mean.feedback.median-given':
      'Das ist der Wert in der Mitte, der Median. Für den Mittelwert teilst du die Summe {sum} durch {n}.',
    'data.mean.feedback.missing-as-mean':
      'Der fehlende Wert ist nicht einfach der Mittelwert. {n} Werte mit dem Mittelwert {mean} ergeben zusammen {total}. Was fehlt noch?',
    'data.mean.feedback.mean-of-means':
      'Die Gruppen sind verschieden gross. Rechne zuerst die Summe jeder Gruppe aus und teile durch alle Kinder.',
    'data.mean.lesson.towers':
      'Drei Türme sind 3, 5 und 7 Würfel hoch. Nimm einen Würfel vom Turm mit 7 und setze ihn auf den Turm mit 3.',
    'data.mean.lesson.evened':
      'Jetzt sind alle drei Türme 5 Würfel hoch. Der Mittelwert ist 5. Kein Würfel ist dazugekommen und keiner ist weg.',
    'data.mean.lesson.share':
      'Vier Kinder sammeln 4, 7, 7 und 10 kg Altpapier. Zusammen sind es {sum} kg. Hätten alle gleich viel gesammelt, wären es {mean} kg pro Kind. Das ist der Mittelwert: Summe durch Anzahl Werte.',

    'data.median.prompt': '{data} Wie gross ist der Median?',
    'data.median.prompt.range': '{data} Wie gross ist die Spannweite?',
    'data.median.prompt.range-chart':
      '{ctx, select, rain {Das Diagramm zeigt den Regen pro Tag in mm.} reading {Das Diagramm zeigt die Lesezeit pro Tag in Minuten.} apples {Das Diagramm zeigt die Äpfel pro Baum.} sunflowers {Das Diagramm zeigt die Höhe der Sonnenblumen in cm.} points {Das Diagramm zeigt die Punkte pro Spiel.} other {Das Diagramm zeigt die Höchsttemperaturen in Lugano in °C.}} Wie gross ist die Spannweite?',
    'data.median.prompt.outlier':
      '{data} Nun wird der grösste Wert {old} durch {new} ersetzt. Was ändert sich stärker?',
    'data.median.option.mean': 'der Mittelwert',
    'data.median.option.median': 'der Median',
    'data.median.option.same': 'beide gleich viel',
    'data.median.step.sort': 'Ordne die Werte der Grösse nach: {list}.',
    'data.median.step.sorted-already': 'Die Werte sind schon der Grösse nach geordnet.',
    'data.median.step.odd':
      'Es sind {n} Werte. In der Mitte steht der {k}. Wert: Der Median ist {median}.',
    'data.median.step.even': 'Es sind {n} Werte. In der Mitte stehen zwei Werte: {a} und {b}.',
    'data.median.step.halfway': 'Der Median liegt genau zwischen ihnen: {eq}.',
    'data.median.step.range': 'Spannweite: grösster minus kleinster Wert, {eq}.',
    'data.median.step.outlier-mean': 'Mittelwert vorher: {before}. Nachher: {after}.',
    'data.median.step.outlier-median':
      'Geordnet: {list}. Der grosse Wert steht ganz am Ende, die Mitte bleibt gleich: Der Median ist vorher und nachher {median}.',
    'data.median.step.outlier-result':
      'Der Mittelwert ändert sich stärker. Ein Ausreisser verschiebt den Mittelwert, den Median kaum.',
    'data.median.hint.sort': 'Ordne die Werte zuerst der Grösse nach.',
    'data.median.hint.odd': 'Es sind {n} Werte. Der Median ist der {k}. Wert.',
    'data.median.hint.even':
      'Es sind {n} Werte. Der Median liegt in der Mitte zwischen dem {k}. und dem {k1}. Wert.',
    'data.median.hint.range': 'Suche den grössten und den kleinsten Wert.',
    'data.median.hint.range-values': 'Der grösste Wert ist {max}, der kleinste {min}.',
    'data.median.hint.outlier':
      'Wie stark ändert sich die Summe? Und welcher Wert steht nach dem Ordnen in der Mitte?',
    'data.median.hint.outlier-middle':
      'Der grösste Wert steht beim Ordnen am Ende, egal wie gross er ist.',
    'data.median.feedback.unsorted':
      'Du hast die Mitte der Liste genommen, so wie sie dasteht. Ordne zuerst: {list}.',
    'data.median.feedback.even-one-middle':
      'Bei einer geraden Anzahl stehen zwei Werte in der Mitte: {a} und {b}. Der Median liegt genau dazwischen, bei {mid}.',
    'data.median.feedback.position':
      '{k} ist die Stelle in der Mitte, nicht der Wert dort. Welcher Wert steht an dieser Stelle?',
    'data.median.feedback.range-as-max':
      'Das ist der grösste Wert. Die Spannweite ist grösster minus kleinster Wert.',
    'data.median.feedback.mean-given':
      'Das ist der Mittelwert. Für den Median ordnest du die Werte und nimmst den in der Mitte.',
    'data.median.lesson.row':
      'Stellt euch der Grösse nach in eine Reihe. Das Kind in der Mitte ist der Median: Die eine Hälfte ist kleiner, die andere grösser. Kommt ein sehr grosser Besuch ans Ende, bleibt die Mitte gleich.',
    'data.median.lesson.even':
      'Bei einer geraden Anzahl Werte stehen zwei in der Mitte. Der Median liegt genau zwischen ihnen.',

    'data.statistics.summary.h-mean': 'Mittelwert',
    'data.statistics.summary.mean':
      'Mittelwert = Summe aller Werte durch Anzahl Werte. Werte 0 zählen mit. Der Mittelwert liegt zwischen dem kleinsten und dem grössten Wert.',
    'data.statistics.summary.towers': 'Türme mit 3, 5 und 7 Würfeln …',
    'data.statistics.summary.evened': '… ausgeglichen: Jeder Turm hat 5 Würfel.',
    'data.statistics.summary.missing':
      'Fehlender Wert: Anzahl mal Mittelwert gibt die Summe. Ziehe die bekannten Werte ab. Beispiel: Mittelwert 6 von 4, 5 und ?.',
    'data.statistics.summary.h-median': 'Median und Spannweite',
    'data.statistics.summary.median':
      'Median: Ordne die Werte der Grösse nach und nimm den in der Mitte. Bei einer geraden Anzahl liegt er zwischen den zwei mittleren Werten.',
    'data.statistics.summary.range':
      'Spannweite = grösster minus kleinster Wert. Für 3, 5, 8 und 20:',
    'data.statistics.summary.outlier':
      'Ein Ausreisser verschiebt den Mittelwert stark, den Median kaum: 3, 5, 8, 20 und 400 haben den Mittelwert 87.2 und den Median 8.',
    'data.statistics.word.mean': 'Mittelwert (Durchschnitt)',
    'data.statistics.word.mean.meaning': 'Summe aller Werte durch die Anzahl Werte.',
    'data.statistics.word.median': 'Median (Zentralwert)',
    'data.statistics.word.median.meaning': 'Der Wert in der Mitte, wenn die Werte geordnet sind.',
    'data.statistics.word.range': 'Spannweite',
    'data.statistics.word.range.meaning': 'Grösster minus kleinster Wert.',
    'data.statistics.word.outlier': 'Ausreisser',
    'data.statistics.word.outlier.meaning': 'Ein Wert, der weit weg von allen anderen liegt.',
    'data.statistics.word.even-out': 'ausgleichen',
    'data.statistics.word.even-out.meaning': 'So verteilen, dass alle gleich viel haben.',

    'data.statistics.use.jump.who': 'Eine Schülerin vor dem Sporttag',
    'data.statistics.use.jump':
      'Sie springt dreimal: 3.10 m, 3.35 m und 3.25 m. Zusammen sind es 9.70 m, im Mittel etwa 3.23 m pro Sprung.',
    'data.statistics.use.marks.who': 'Ein Schüler mit seinen eigenen Noten',
    'data.statistics.use.marks':
      'In Mathematik hat er die Noten 4.5, 5, 5.5 und 4, im Mittel 4.75. Wie verändert die nächste Prüfung den Durchschnitt?',
    'data.statistics.use.marks.slider': 'Nächste Note',
    'data.statistics.use.marks.mean': 'Neuer Mittelwert',
    'data.statistics.use.machine.who': 'Ein Polymechaniker EFZ',
    'data.statistics.use.machine':
      'Er misst fünf gefräste Teile: 20.02, 19.98, 20.01, 20.00 und 19.99 mm. Der Mittelwert 20.00 mm zeigt, dass die Maschine richtig eingestellt ist. Die Spannweite 0.04 mm zeigt, wie genau sie arbeitet.',
    'data.statistics.use.rent.who': 'Eine Sozialarbeiterin',
    'data.statistics.use.rent':
      'Sie beschreibt die Mieten in einem Quartier. Ein paar sehr teure Wohnungen heben den Mittelwert stark an. Darum nennt sie den Median: Die Hälfte der Wohnungen kostet weniger, die Hälfte mehr.',
  },
  'fr-CH': {
    'data.statistics.list-sep': `${NNBSP}; `,
    'data.statistics.unknown': 'une valeur inconnue',
    'data.statistics.day': '{i, select, 1 {Lu} 2 {Ma} 3 {Me} 4 {Je} 5 {Ve} 6 {Sa} other {Di}}',
    'data.statistics.cat':
      '{ctx, select, goals {Match {i}} points {Match {i}} apples {Arbre {i}} sunflowers {Fleur {i}} jump {Essai {i}} sprint {Course {i}} other {{i}}}',
    'data.statistics.head':
      '{ctx, select, towers {Tour} goals {Match} points {Match} apples {Arbre} sunflowers {Fleur} jump {Essai} sprint {Course} other {Jour}}',
    'data.statistics.vhead':
      '{ctx, select, towers {Cubes} goals {Buts} points {Points} apples {Pommes} sunflowers {Hauteur (cm)} jump {Longueur (m)} sprint {Temps (s)} rain {Pluie (mm)} reading {Minutes} other {Temp. (°C)}}',
    'data.statistics.data': `{ctx, select, towers {Les tours ont {list} cubes de haut.} goals {Buts par match${NBSP}: {list}.} rain {Pluie par jour en mm${NBSP}: {list}.} reading {Temps de lecture par jour en minutes${NBSP}: {list}.} apples {Pommes par arbre dans un verger haute-tige${NBSP}: {list}.} sunflowers {Hauteur des tournesols en cm${NBSP}: {list}.} points {Points par match d’unihockey${NBSP}: {list}.} jump {Sauts en longueur à la journée sportive en m${NBSP}: {list}.} sprint {Temps sur 60 m en secondes${NBSP}: {list}.} other {Températures maximales à Lugano en °C${NBSP}: {list}.}}`,
    'data.statistics.unit.cubes': 'cubes',
    'data.statistics.unit.mm': 'mm',
    'data.statistics.unit.min': 'min',
    'data.statistics.unit.cm': 'cm',
    'data.statistics.unit.m': 'm',
    'data.statistics.unit.s': 's',
    'data.statistics.unit.deg': '°C',
    'data.mean.prompt': `{data} Quelle est la moyenne${NNBSP}?`,
    'data.mean.prompt.towers': `Égalise les tours jusqu’à ce qu’elles aient toutes la même hauteur. Combien de cubes a alors chaque tour${NNBSP}?`,
    'data.mean.prompt.chart': `{ctx, select, goals {Le diagramme montre les buts par match.} rain {Le diagramme montre la pluie par jour en mm.} apples {Le diagramme montre les pommes par arbre.} other {Le diagramme montre les points par match.}} Quelle est la moyenne${NNBSP}?`,
    'data.mean.prompt.table': `{ctx, select, goals {Le tableau montre les buts par match.} rain {Le tableau montre la pluie par jour en mm.} apples {Le tableau montre les pommes par arbre.} other {Le tableau montre les points par match.}} Quelle est la moyenne${NNBSP}?`,
    'data.mean.prompt.missing': `{data} La moyenne est {mean}. Quelle valeur manque${NNBSP}?`,
    'data.mean.prompt.groups': `À la journée sportive, le groupe A saute en moyenne {m1} m, le groupe B {m2} m. Le groupe A compte {c1} enfants, le groupe B {c2}. Quelle est la moyenne des sauts des {total} enfants${NNBSP}?`,
    'data.mean.step.sum': `Additionne les {n} valeurs${NBSP}: {eq}.`,
    'data.mean.step.zeros': `Les valeurs 0 comptent aussi${NBSP}: il y a {n} valeurs.`,
    'data.mean.step.divide': `Divise la somme par le nombre de valeurs${NBSP}: {eq}.`,
    'data.mean.step.evened': 'Égalisée, chaque tour a {mean} cubes de haut. La moyenne est {mean}.',
    'data.mean.step.check': `Contrôle${NBSP}: la moyenne {mean} se situe entre la plus petite valeur {min} et la plus grande valeur {max}.`,
    'data.mean.step.total': '{n} valeurs de moyenne {mean} donnent ensemble {eq}.',
    'data.mean.step.known': 'Les valeurs connues donnent ensemble {eq}.',
    'data.mean.step.missing': 'Il manque {eq}.',
    'data.mean.step.group': `Groupe {g} en tout${NBSP}: {eq}.`,
    'data.mean.step.all': `Les {total} enfants en tout${NBSP}: {eq}.`,
    'data.mean.hint.towers': 'Prends des cubes des tours hautes et pose-les sur les tours basses.',
    'data.mean.hint.rule': 'Additionne toutes les valeurs et divise par le nombre de valeurs.',
    'data.mean.hint.sum': 'Il y a {n} valeurs. Leur somme est {sum}.',
    'data.mean.hint.total': `Quelle doit être la somme de toutes les valeurs${NNBSP}?`,
    'data.mean.hint.total-value': '{n} valeurs de moyenne {mean} donnent ensemble {total}.',
    'data.mean.hint.groups':
      'Calcule d’abord la distance sautée par chaque groupe en tout. Divise ensuite par le nombre total d’enfants.',
    'data.mean.hint.group': `Groupe A${NBSP}: {c} enfants fois {m} m, cela fait {s} m.`,
    'data.mean.feedback.sum-only':
      'C’est la somme. Partage encore {sum} équitablement entre les {n} valeurs.',
    'data.mean.feedback.zero-skipped': `Les valeurs 0 comptent aussi${NBSP}: un match sans but reste un match. Divise par les {n} valeurs.`,
    'data.mean.feedback.wrong-count': `Compte encore une fois les valeurs${NBSP}: il y en a {n}. Numérote-les en additionnant.`,
    'data.mean.feedback.median-given':
      'C’est la valeur du milieu, la médiane. Pour la moyenne, divise la somme {sum} par {n}.',
    'data.mean.feedback.missing-as-mean': `La valeur manquante n’est pas simplement la moyenne. {n} valeurs de moyenne {mean} donnent ensemble {total}. Que manque-t-il encore${NNBSP}?`,
    'data.mean.feedback.mean-of-means':
      'Les groupes n’ont pas la même taille. Calcule d’abord la somme de chaque groupe, puis divise par le nombre total d’enfants.',
    'data.mean.lesson.towers':
      'Trois tours ont 3, 5 et 7 cubes de haut. Prends un cube de la tour de 7 et pose-le sur la tour de 3.',
    'data.mean.lesson.evened':
      'Maintenant, les trois tours ont 5 cubes de haut. La moyenne est 5. Aucun cube n’a été ajouté ni enlevé.',
    'data.mean.lesson.share': `Quatre enfants récoltent 4, 7, 7 et 10 kg de vieux papier. Ensemble, cela fait {sum} kg. Si tous en avaient récolté autant, chacun aurait {mean} kg. C’est la moyenne${NBSP}: la somme divisée par le nombre de valeurs.`,
    'data.median.prompt': `{data} Quelle est la médiane${NNBSP}?`,
    'data.median.prompt.range': `{data} Quelle est l’étendue${NNBSP}?`,
    'data.median.prompt.range-chart': `{ctx, select, rain {Le diagramme montre la pluie par jour en mm.} reading {Le diagramme montre le temps de lecture par jour en minutes.} apples {Le diagramme montre les pommes par arbre.} sunflowers {Le diagramme montre la hauteur des tournesols en cm.} points {Le diagramme montre les points par match.} other {Le diagramme montre les températures maximales à Lugano en °C.}} Quelle est l’étendue${NNBSP}?`,
    'data.median.prompt.outlier': `{data} Maintenant, la plus grande valeur {old} est remplacée par {new}. Qu’est-ce qui change le plus${NNBSP}?`,
    'data.median.option.mean': 'la moyenne',
    'data.median.option.median': 'la médiane',
    'data.median.option.same': 'les deux autant',
    'data.median.step.sort': `Range les valeurs par ordre de grandeur${NBSP}: {list}.`,
    'data.median.step.sorted-already': 'Les valeurs sont déjà rangées par ordre de grandeur.',
    'data.median.step.odd': `Il y a {n} valeurs. Au milieu se trouve la valeur numéro {k}${NBSP}: la médiane est {median}.`,
    'data.median.step.even': `Il y a {n} valeurs. Au milieu se trouvent deux valeurs${NBSP}: {a} et {b}.`,
    'data.median.step.halfway': `La médiane se situe exactement entre elles${NBSP}: {eq}.`,
    'data.median.step.range': `Étendue${NBSP}: plus grande valeur moins plus petite valeur, {eq}.`,
    'data.median.step.outlier-mean': `Moyenne avant${NBSP}: {before}. Après${NBSP}: {after}.`,
    'data.median.step.outlier-median': `Rangées${NBSP}: {list}. La grande valeur est tout à la fin, le milieu ne change pas${NBSP}: la médiane est {median} avant et après.`,
    'data.median.step.outlier-result':
      'La moyenne change le plus. Une valeur extrême déplace la moyenne, mais presque pas la médiane.',
    'data.median.hint.sort': 'Range d’abord les valeurs par ordre de grandeur.',
    'data.median.hint.odd': 'Il y a {n} valeurs. La médiane est la valeur numéro {k}.',
    'data.median.hint.even':
      'Il y a {n} valeurs. La médiane se situe au milieu entre la valeur numéro {k} et la valeur numéro {k1}.',
    'data.median.hint.range': 'Cherche la plus grande et la plus petite valeur.',
    'data.median.hint.range-values': 'La plus grande valeur est {max}, la plus petite {min}.',
    'data.median.hint.outlier': `De combien la somme change-t-elle${NNBSP}? Et quelle valeur est au milieu une fois les valeurs rangées${NNBSP}?`,
    'data.median.hint.outlier-middle':
      'Une fois les valeurs rangées, la plus grande est à la fin, quelle que soit sa taille.',
    'data.median.feedback.unsorted': `Tu as pris le milieu de la liste telle qu’elle est écrite. Range d’abord${NBSP}: {list}.`,
    'data.median.feedback.even-one-middle': `Avec un nombre pair de valeurs, deux valeurs sont au milieu${NBSP}: {a} et {b}. La médiane est exactement entre elles, à {mid}.`,
    'data.median.feedback.position': `{k} est la place au milieu, pas la valeur qui s’y trouve. Quelle valeur est à cette place${NNBSP}?`,
    'data.median.feedback.range-as-max':
      'C’est la plus grande valeur. L’étendue est la plus grande valeur moins la plus petite.',
    'data.median.feedback.mean-given':
      'C’est la moyenne. Pour la médiane, range les valeurs et prends celle du milieu.',
    'data.median.lesson.row': `Mettez-vous en rang du plus petit au plus grand. L’enfant au milieu est la médiane${NBSP}: une moitié est plus petite, l’autre plus grande. Si un très grand visiteur arrive au bout, le milieu ne change pas.`,
    'data.median.lesson.even':
      'Avec un nombre pair de valeurs, deux sont au milieu. La médiane se situe exactement entre elles.',
    'data.statistics.summary.h-mean': 'Moyenne',
    'data.statistics.summary.mean':
      'Moyenne = somme de toutes les valeurs divisée par le nombre de valeurs (l’effectif). Les valeurs 0 comptent. La moyenne se situe entre la plus petite et la plus grande valeur.',
    'data.statistics.summary.towers': 'Des tours de 3, 5 et 7 cubes …',
    'data.statistics.summary.evened': `… égalisées${NBSP}: chaque tour a 5 cubes.`,
    'data.statistics.summary.missing': `Valeur manquante${NBSP}: le nombre de valeurs fois la moyenne donne la somme. Soustrais les valeurs connues. Exemple${NBSP}: moyenne 6 de 4, 5 et${NNBSP}?.`,
    'data.statistics.summary.h-median': 'Médiane et étendue',
    'data.statistics.summary.median': `Médiane${NBSP}: range les valeurs par ordre de grandeur et prends celle du milieu. Avec un nombre pair de valeurs, elle se situe entre les deux valeurs du milieu.`,
    'data.statistics.summary.range': `Étendue = plus grande valeur moins plus petite valeur. Pour 3, 5, 8 et 20${NBSP}:`,
    'data.statistics.summary.outlier': `Une valeur extrême déplace beaucoup la moyenne, presque pas la médiane${NBSP}: 3, 5, 8, 20 et 400 ont la moyenne 87,2 et la médiane 8.`,
    'data.statistics.word.mean': 'moyenne',
    'data.statistics.word.mean.meaning':
      'La somme de toutes les valeurs divisée par le nombre de valeurs.',
    'data.statistics.word.median': 'médiane',
    'data.statistics.word.median.meaning': 'La valeur du milieu quand les valeurs sont rangées.',
    'data.statistics.word.range': 'étendue',
    'data.statistics.word.range.meaning': 'La plus grande valeur moins la plus petite.',
    'data.statistics.word.outlier': 'valeur extrême',
    'data.statistics.word.outlier.meaning': 'Une valeur très éloignée de toutes les autres.',
    'data.statistics.word.even-out': 'égaliser',
    'data.statistics.word.even-out.meaning': 'Répartir pour que chacun ait autant.',
    'data.statistics.use.jump.who': 'Une élève avant la journée sportive',
    'data.statistics.use.jump': `Elle saute trois fois${NBSP}: 3,10 m, 3,35 m et 3,25 m. Ensemble, cela fait 9,70 m, en moyenne environ 3,23 m par saut.`,
    'data.statistics.use.marks.who': 'Un élève avec ses propres notes',
    'data.statistics.use.marks': `En mathématiques, il a les notes 4,5${NNBSP}; 5${NNBSP}; 5,5 et 4, en moyenne 4,75. Comment la prochaine épreuve change-t-elle la moyenne${NNBSP}?`,
    'data.statistics.use.marks.slider': 'Prochaine note',
    'data.statistics.use.marks.mean': 'Nouvelle moyenne',
    'data.statistics.use.machine.who': 'Un polymécanicien CFC',
    'data.statistics.use.machine': `Il mesure cinq pièces fraisées${NBSP}: 20,02${NNBSP}; 19,98${NNBSP}; 20,01${NNBSP}; 20,00 et 19,99 mm. La moyenne de 20,00 mm montre que la machine est bien réglée. L’étendue de 0,04 mm montre avec quelle précision elle travaille.`,
    'data.statistics.use.rent.who': 'Une assistante sociale',
    'data.statistics.use.rent': `Elle décrit les loyers d’un quartier. Quelques appartements très chers font beaucoup monter la moyenne. C’est pourquoi elle indique la médiane${NBSP}: la moitié des appartements coûtent moins, l’autre moitié plus.`,
  },
  'it-CH': {
    'data.statistics.list-sep': '; ',
    'data.statistics.unknown': 'un valore sconosciuto',
    'data.statistics.day': '{i, select, 1 {Lu} 2 {Ma} 3 {Me} 4 {Gi} 5 {Ve} 6 {Sa} other {Do}}',
    'data.statistics.cat':
      '{ctx, select, goals {Partita {i}} points {Partita {i}} apples {Albero {i}} sunflowers {Fiore {i}} jump {Prova {i}} sprint {Corsa {i}} other {{i}}}',
    'data.statistics.head':
      '{ctx, select, towers {Torre} goals {Partita} points {Partita} apples {Albero} sunflowers {Fiore} jump {Prova} sprint {Corsa} other {Giorno}}',
    'data.statistics.vhead':
      '{ctx, select, towers {Cubi} goals {Gol} points {Punti} apples {Mele} sunflowers {Altezza (cm)} jump {Salto (m)} sprint {Tempo (s)} rain {Pioggia (mm)} reading {Minuti} other {Temp. (°C)}}',
    'data.statistics.data':
      '{ctx, select, towers {Le torri sono alte {list} cubi.} goals {Gol per partita: {list}.} rain {Pioggia al giorno in mm: {list}.} reading {Tempo di lettura al giorno in minuti: {list}.} apples {Mele per albero in un frutteto ad alto fusto: {list}.} sunflowers {Altezza dei girasoli in cm: {list}.} points {Punti per partita di unihockey: {list}.} jump {Salti in lungo alla giornata sportiva in m: {list}.} sprint {Tempi sui 60 m in secondi: {list}.} other {Temperature massime a Lugano in °C: {list}.}}',
    'data.statistics.unit.cubes': 'cubi',
    'data.statistics.unit.mm': 'mm',
    'data.statistics.unit.min': 'min',
    'data.statistics.unit.cm': 'cm',
    'data.statistics.unit.m': 'm',
    'data.statistics.unit.s': 's',
    'data.statistics.unit.deg': '°C',
    'data.mean.prompt': '{data} Quanto vale la media?',
    'data.mean.prompt.towers':
      'Pareggia le torri finché sono tutte alte uguali. Quanti cubi ha allora ogni torre?',
    'data.mean.prompt.chart':
      '{ctx, select, goals {Il diagramma mostra i gol per partita.} rain {Il diagramma mostra la pioggia al giorno in mm.} apples {Il diagramma mostra le mele per albero.} other {Il diagramma mostra i punti per partita.}} Quanto vale la media?',
    'data.mean.prompt.table':
      '{ctx, select, goals {La tabella mostra i gol per partita.} rain {La tabella mostra la pioggia al giorno in mm.} apples {La tabella mostra le mele per albero.} other {La tabella mostra i punti per partita.}} Quanto vale la media?',
    'data.mean.prompt.missing': '{data} La media è {mean}. Quale valore manca?',
    'data.mean.prompt.groups':
      'Alla giornata sportiva il gruppo A salta in media {m1} m, il gruppo B {m2} m. Il gruppo A ha {c1} bambini, il gruppo B {c2}. Quanto saltano in media tutti i {total} bambini?',
    'data.mean.step.sum': 'Addiziona tutti i {n} valori: {eq}.',
    'data.mean.step.zeros': 'Anche i valori 0 contano: sono {n} valori.',
    'data.mean.step.divide': 'Dividi la somma per il numero di dati: {eq}.',
    'data.mean.step.evened': 'Pareggiata, ogni torre è alta {mean} cubi. La media è {mean}.',
    'data.mean.step.check':
      'Controllo: la media {mean} sta tra il valore più piccolo {min} e il valore più grande {max}.',
    'data.mean.step.total': '{n} valori con media {mean} danno insieme {eq}.',
    'data.mean.step.known': 'I valori noti danno insieme {eq}.',
    'data.mean.step.missing': 'Manca {eq}.',
    'data.mean.step.group': 'Gruppo {g} insieme: {eq}.',
    'data.mean.step.all': 'Tutti i {total} bambini insieme: {eq}.',
    'data.mean.hint.towers': 'Prendi cubi dalle torri alte e mettili su quelle basse.',
    'data.mean.hint.rule': 'Addiziona tutti i valori e dividi per il numero di dati.',
    'data.mean.hint.sum': 'Sono {n} valori. La loro somma è {sum}.',
    'data.mean.hint.total': 'Quanto deve valere la somma di tutti i valori?',
    'data.mean.hint.total-value': '{n} valori con media {mean} danno insieme {total}.',
    'data.mean.hint.groups':
      'Calcola prima quanto salta ogni gruppo in tutto. Poi dividi per tutti i bambini.',
    'data.mean.hint.group': 'Gruppo A: {c} bambini per {m} m fa {s} m.',
    'data.mean.feedback.sum-only':
      'Questa è la somma. Ora dividi {sum} in parti uguali tra tutti i {n} valori.',
    'data.mean.feedback.zero-skipped':
      'Anche i valori 0 contano: una partita senza gol è comunque una partita. Dividi per tutti i {n} valori.',
    'data.mean.feedback.wrong-count':
      'Conta di nuovo i valori: sono {n}. Numerali mentre addizioni.',
    'data.mean.feedback.median-given':
      'Questo è il valore in mezzo, la mediana. Per la media dividi la somma {sum} per {n}.',
    'data.mean.feedback.missing-as-mean':
      'Il valore mancante non è semplicemente la media. {n} valori con media {mean} danno insieme {total}. Che cosa manca ancora?',
    'data.mean.feedback.mean-of-means':
      'I gruppi non sono grandi uguali. Calcola prima la somma di ogni gruppo e dividi per tutti i bambini.',
    'data.mean.lesson.towers':
      'Tre torri sono alte 3, 5 e 7 cubi. Prendi un cubo dalla torre di 7 e mettilo sulla torre di 3.',
    'data.mean.lesson.evened':
      'Ora tutte e tre le torri sono alte 5 cubi. La media è 5. Nessun cubo è stato aggiunto o tolto.',
    'data.mean.lesson.share':
      'Quattro bambini raccolgono 4, 7, 7 e 10 kg di carta straccia. Insieme sono {sum} kg. Se tutti ne avessero raccolta la stessa quantità, sarebbero {mean} kg a testa. Questa è la media: la somma diviso il numero di dati.',
    'data.median.prompt': '{data} Quanto vale la mediana?',
    'data.median.prompt.range': '{data} Quanto vale il campo di variazione?',
    'data.median.prompt.range-chart':
      '{ctx, select, rain {Il diagramma mostra la pioggia al giorno in mm.} reading {Il diagramma mostra il tempo di lettura al giorno in minuti.} apples {Il diagramma mostra le mele per albero.} sunflowers {Il diagramma mostra l’altezza dei girasoli in cm.} points {Il diagramma mostra i punti per partita.} other {Il diagramma mostra le temperature massime a Lugano in °C.}} Quanto vale il campo di variazione?',
    'data.median.prompt.outlier':
      '{data} Ora il valore più grande {old} viene sostituito da {new}. Che cosa cambia di più?',
    'data.median.option.mean': 'la media',
    'data.median.option.median': 'la mediana',
    'data.median.option.same': 'entrambe allo stesso modo',
    'data.median.step.sort': 'Ordina i valori per grandezza: {list}.',
    'data.median.step.sorted-already': 'I valori sono già ordinati per grandezza.',
    'data.median.step.odd': 'Sono {n} valori. In mezzo c’è il {k}° valore: la mediana è {median}.',
    'data.median.step.even': 'Sono {n} valori. In mezzo ci sono due valori: {a} e {b}.',
    'data.median.step.halfway': 'La mediana sta esattamente tra loro: {eq}.',
    'data.median.step.range':
      'Campo di variazione: valore più grande meno valore più piccolo, {eq}.',
    'data.median.step.outlier-mean': 'Media prima: {before}. Dopo: {after}.',
    'data.median.step.outlier-median':
      'Ordinati: {list}. Il valore grande sta proprio alla fine, il mezzo resta uguale: la mediana è {median} prima e dopo.',
    'data.median.step.outlier-result':
      'La media cambia di più. Un valore anomalo sposta la media, la mediana quasi per niente.',
    'data.median.hint.sort': 'Ordina prima i valori per grandezza.',
    'data.median.hint.odd': 'Sono {n} valori. La mediana è il {k}° valore.',
    'data.median.hint.even':
      'Sono {n} valori. La mediana sta a metà tra il {k}° e il {k1}° valore.',
    'data.median.hint.range': 'Cerca il valore più grande e quello più piccolo.',
    'data.median.hint.range-values': 'Il valore più grande è {max}, il più piccolo {min}.',
    'data.median.hint.outlier':
      'Di quanto cambia la somma? E quale valore sta in mezzo dopo aver ordinato?',
    'data.median.hint.outlier-middle':
      'Dopo aver ordinato, il valore più grande sta alla fine, per quanto grande sia.',
    'data.median.feedback.unsorted':
      'Hai preso il mezzo della lista così com’è scritta. Ordina prima: {list}.',
    'data.median.feedback.even-one-middle':
      'Con un numero pari di valori, in mezzo ce ne sono due: {a} e {b}. La mediana sta esattamente tra loro, a {mid}.',
    'data.median.feedback.position':
      '{k} è il posto in mezzo, non il valore che c’è. Quale valore sta in quel posto?',
    'data.median.feedback.range-as-max':
      'Questo è il valore più grande. Il campo di variazione è il valore più grande meno il più piccolo.',
    'data.median.feedback.mean-given':
      'Questa è la media. Per la mediana ordina i valori e prendi quello in mezzo.',
    'data.median.lesson.row':
      'Mettetevi in fila dal più piccolo al più grande. Il bambino in mezzo è la mediana: metà sono più piccoli, metà più grandi. Se alla fine arriva un ospite molto alto, il mezzo resta uguale.',
    'data.median.lesson.even':
      'Con un numero pari di valori, in mezzo ce ne sono due. La mediana sta esattamente tra loro.',
    'data.statistics.summary.h-mean': 'Media',
    'data.statistics.summary.mean':
      'Media = somma di tutti i valori diviso il numero di dati. Anche i valori 0 contano. La media sta tra il valore più piccolo e quello più grande.',
    'data.statistics.summary.towers': 'Torri di 3, 5 e 7 cubi …',
    'data.statistics.summary.evened': '… pareggiate: ogni torre ha 5 cubi.',
    'data.statistics.summary.missing':
      'Valore mancante: il numero di dati per la media dà la somma. Sottrai i valori noti. Esempio: media 6 di 4, 5 e ?.',
    'data.statistics.summary.h-median': 'Mediana e campo di variazione',
    'data.statistics.summary.median':
      'Mediana: ordina i valori per grandezza e prendi quello in mezzo. Con un numero pari di valori sta tra i due valori centrali.',
    'data.statistics.summary.range':
      'Campo di variazione = valore più grande meno valore più piccolo. Per 3, 5, 8 e 20:',
    'data.statistics.summary.outlier':
      'Un valore anomalo sposta molto la media, la mediana quasi per niente: 3, 5, 8, 20 e 400 hanno media 87,2 e mediana 8.',
    'data.statistics.word.mean': 'media',
    'data.statistics.word.mean.meaning': 'La somma di tutti i valori diviso il numero di dati.',
    'data.statistics.word.median': 'mediana',
    'data.statistics.word.median.meaning': 'Il valore in mezzo quando i valori sono ordinati.',
    'data.statistics.word.range': 'campo di variazione',
    'data.statistics.word.range.meaning': 'Il valore più grande meno il più piccolo.',
    'data.statistics.word.outlier': 'valore anomalo',
    'data.statistics.word.outlier.meaning': 'Un valore molto lontano da tutti gli altri.',
    'data.statistics.word.even-out': 'pareggiare',
    'data.statistics.word.even-out.meaning': 'Distribuire in modo che tutti abbiano lo stesso.',
    'data.statistics.use.jump.who': 'Un’allieva prima della giornata sportiva',
    'data.statistics.use.jump':
      'Salta tre volte: 3,10 m, 3,35 m e 3,25 m. Insieme fanno 9,70 m, in media circa 3,23 m per salto.',
    'data.statistics.use.marks.who': 'Un allievo con le sue note',
    'data.statistics.use.marks':
      'In matematica ha le note 4,5; 5; 5,5 e 4, in media 4,75. Come cambia la media con la prossima verifica?',
    'data.statistics.use.marks.slider': 'Prossima nota',
    'data.statistics.use.marks.mean': 'Nuova media',
    'data.statistics.use.machine.who': 'Un polimeccanico AFC',
    'data.statistics.use.machine':
      'Misura cinque pezzi fresati: 20,02; 19,98; 20,01; 20,00 e 19,99 mm. La media di 20,00 mm mostra che la macchina è regolata bene. Il campo di variazione di 0,04 mm mostra con quanta precisione lavora.',
    'data.statistics.use.rent.who': 'Un’assistente sociale',
    'data.statistics.use.rent':
      'Descrive gli affitti di un quartiere. Alcuni appartamenti molto cari alzano molto la media. Per questo indica la mediana: metà degli appartamenti costa meno, metà di più.',
  },
  en: {
    'data.statistics.list-sep': ', ',
    'data.statistics.unknown': 'an unknown value',
    'data.statistics.day':
      '{i, select, 1 {Mon} 2 {Tue} 3 {Wed} 4 {Thu} 5 {Fri} 6 {Sat} other {Sun}}',
    'data.statistics.cat':
      '{ctx, select, goals {Match {i}} points {Match {i}} apples {Tree {i}} sunflowers {Flower {i}} jump {Jump {i}} sprint {Run {i}} other {{i}}}',
    'data.statistics.head':
      '{ctx, select, towers {Tower} goals {Match} points {Match} apples {Tree} sunflowers {Flower} jump {Jump} sprint {Run} other {Day}}',
    'data.statistics.vhead':
      '{ctx, select, towers {Cubes} goals {Goals} points {Points} apples {Apples} sunflowers {Height (cm)} jump {Length (m)} sprint {Time (s)} rain {Rain (mm)} reading {Minutes} other {Temp. (°C)}}',
    'data.statistics.data':
      '{ctx, select, towers {The towers are {list} cubes high.} goals {Goals per match: {list}.} rain {Rain per day in mm: {list}.} reading {Reading time per day in minutes: {list}.} apples {Apples per tree in a traditional orchard: {list}.} sunflowers {Heights of the sunflowers in cm: {list}.} points {Points per floorball match: {list}.} jump {Long jumps on sports day in m: {list}.} sprint {Times for 60 m in seconds: {list}.} other {Highest temperatures in Lugano in °C: {list}.}}',
    'data.statistics.unit.cubes': 'cubes',
    'data.statistics.unit.mm': 'mm',
    'data.statistics.unit.min': 'min',
    'data.statistics.unit.cm': 'cm',
    'data.statistics.unit.m': 'm',
    'data.statistics.unit.s': 's',
    'data.statistics.unit.deg': '°C',

    'data.mean.prompt': '{data} What is the mean?',
    'data.mean.prompt.towers':
      'Even out the towers until they are all the same height. How many cubes does each tower have then?',
    'data.mean.prompt.chart':
      '{ctx, select, goals {The chart shows the goals per match.} rain {The chart shows the rain per day in mm.} apples {The chart shows the apples per tree.} other {The chart shows the points per match.}} What is the mean?',
    'data.mean.prompt.table':
      '{ctx, select, goals {The table shows the goals per match.} rain {The table shows the rain per day in mm.} apples {The table shows the apples per tree.} other {The table shows the points per match.}} What is the mean?',
    'data.mean.prompt.missing': '{data} The mean is {mean}. Which value is missing?',
    'data.mean.prompt.groups':
      'On sports day, group A jumps {m1} m on average and group B {m2} m. Group A has {c1} children, group B has {c2}. What is the mean jump of all {total} children?',
    'data.mean.step.sum': 'Add all {n} values: {eq}.',
    'data.mean.step.zeros': 'The values 0 count too: there are {n} values.',
    'data.mean.step.divide': 'Divide the sum by the number of values: {eq}.',
    'data.mean.step.evened': 'Evened out, each tower is {mean} cubes high. The mean is {mean}.',
    'data.mean.step.check':
      'Check: the mean {mean} lies between the smallest value {min} and the largest value {max}.',
    'data.mean.step.total': '{n} values with the mean {mean} make {eq} together.',
    'data.mean.step.known': 'The known values make {eq} together.',
    'data.mean.step.missing': 'Missing: {eq}.',
    'data.mean.step.group': 'Group {g} together: {eq}.',
    'data.mean.step.all': 'All {total} children together: {eq}.',
    'data.mean.hint.towers': 'Take cubes from the tall towers and put them on the short ones.',
    'data.mean.hint.rule': 'Add all the values and divide by the number of values.',
    'data.mean.hint.sum': 'There are {n} values. Their sum is {sum}.',
    'data.mean.hint.total': 'How large must the sum of all the values be?',
    'data.mean.hint.total-value': '{n} values with the mean {mean} make {total} together.',
    'data.mean.hint.groups':
      'First work out how far each group jumps together. Then divide by all the children.',
    'data.mean.hint.group': 'Group A: {c} children times {m} m is {s} m.',
    'data.mean.feedback.sum-only':
      'That is the sum. Now share the {sum} fairly among all {n} values.',
    'data.mean.feedback.zero-skipped':
      'The values 0 count too: a match without a goal is still a match. Divide by all {n} values.',
    'data.mean.feedback.wrong-count':
      'Count the values again: there are {n}. Number them while you add.',
    'data.mean.feedback.median-given':
      'That is the value in the middle, the median. For the mean, divide the sum {sum} by {n}.',
    'data.mean.feedback.missing-as-mean':
      'The missing value is not simply the mean. {n} values with the mean {mean} make {total} together. What is still missing?',
    'data.mean.feedback.mean-of-means':
      'The groups have different sizes. First work out the sum of each group, then divide by all the children.',
    'data.mean.lesson.towers':
      'Three towers are 3, 5 and 7 cubes high. Take one cube from the tower of 7 and put it on the tower of 3.',
    'data.mean.lesson.evened':
      'Now all three towers are 5 cubes high. The mean is 5. No cube was added and none was taken away.',
    'data.mean.lesson.share':
      'Four children collect 4, 7, 7 and 10 kg of waste paper. Together that is {sum} kg. If everyone had collected the same, each would have {mean} kg. That is the mean: the sum divided by the number of values.',

    'data.median.prompt': '{data} What is the median?',
    'data.median.prompt.range': '{data} What is the range?',
    'data.median.prompt.range-chart':
      '{ctx, select, rain {The chart shows the rain per day in mm.} reading {The chart shows the reading time per day in minutes.} apples {The chart shows the apples per tree.} sunflowers {The chart shows the heights of the sunflowers in cm.} points {The chart shows the points per match.} other {The chart shows the highest temperatures in Lugano in °C.}} What is the range?',
    'data.median.prompt.outlier':
      '{data} Now the largest value {old} is replaced by {new}. What changes more?',
    'data.median.option.mean': 'the mean',
    'data.median.option.median': 'the median',
    'data.median.option.same': 'both the same',
    'data.median.step.sort': 'Sort the values by size: {list}.',
    'data.median.step.sorted-already': 'The values are already sorted by size.',
    'data.median.step.odd':
      'There are {n} values. Value number {k} is in the middle: the median is {median}.',
    'data.median.step.even': 'There are {n} values. Two values are in the middle: {a} and {b}.',
    'data.median.step.halfway': 'The median lies exactly between them: {eq}.',
    'data.median.step.range': 'Range: largest minus smallest value, {eq}.',
    'data.median.step.outlier-mean': 'Mean before: {before}. After: {after}.',
    'data.median.step.outlier-median':
      'Sorted: {list}. The large value is at the very end, the middle stays the same: the median is {median} before and after.',
    'data.median.step.outlier-result':
      'The mean changes more. An outlier moves the mean, but hardly the median.',
    'data.median.hint.sort': 'First sort the values by size.',
    'data.median.hint.odd': 'There are {n} values. The median is value number {k}.',
    'data.median.hint.even':
      'There are {n} values. The median lies halfway between value number {k} and value number {k1}.',
    'data.median.hint.range': 'Find the largest and the smallest value.',
    'data.median.hint.range-values': 'The largest value is {max}, the smallest {min}.',
    'data.median.hint.outlier':
      'How much does the sum change? And which value is in the middle after sorting?',
    'data.median.hint.outlier-middle':
      'After sorting, the largest value is at the end, however large it is.',
    'data.median.feedback.unsorted':
      'You took the middle of the list as it is written. Sort it first: {list}.',
    'data.median.feedback.even-one-middle':
      'With an even number of values, two values are in the middle: {a} and {b}. The median lies exactly between them, at {mid}.',
    'data.median.feedback.position':
      '{k} is the place in the middle, not the value there. Which value is at that place?',
    'data.median.feedback.range-as-max':
      'That is the largest value. The range is the largest minus the smallest value.',
    'data.median.feedback.mean-given':
      'That is the mean. For the median, sort the values and take the one in the middle.',
    'data.median.lesson.row':
      'Stand in a row from shortest to tallest. The child in the middle is the median: half are shorter, half are taller. If a very tall visitor joins at the end, the middle stays the same.',
    'data.median.lesson.even':
      'With an even number of values, two are in the middle. The median lies exactly between them.',

    'data.statistics.summary.h-mean': 'Mean',
    'data.statistics.summary.mean':
      'Mean = sum of all values divided by the number of values. Values of 0 count. The mean lies between the smallest and the largest value.',
    'data.statistics.summary.towers': 'Towers of 3, 5 and 7 cubes …',
    'data.statistics.summary.evened': '… evened out: each tower has 5 cubes.',
    'data.statistics.summary.missing':
      'Missing value: the number of values times the mean gives the sum. Subtract the known values. Example: mean 6 of 4, 5 and ?.',
    'data.statistics.summary.h-median': 'Median and range',
    'data.statistics.summary.median':
      'Median: sort the values by size and take the one in the middle. With an even number of values it lies between the two middle values.',
    'data.statistics.summary.range': 'Range = largest minus smallest value. For 3, 5, 8 and 20:',
    'data.statistics.summary.outlier':
      'An outlier moves the mean a lot, the median hardly: 3, 5, 8, 20 and 400 have the mean 87.2 and the median 8.',
    'data.statistics.word.mean': 'mean (average)',
    'data.statistics.word.mean.meaning': 'The sum of all values divided by the number of values.',
    'data.statistics.word.median': 'median',
    'data.statistics.word.median.meaning': 'The value in the middle when the values are sorted.',
    'data.statistics.word.range': 'range',
    'data.statistics.word.range.meaning': 'The largest minus the smallest value.',
    'data.statistics.word.outlier': 'outlier',
    'data.statistics.word.outlier.meaning': 'A value far away from all the others.',
    'data.statistics.word.even-out': 'to even out',
    'data.statistics.word.even-out.meaning': 'To share out so that everyone has the same.',

    'data.statistics.use.jump.who': 'A student before sports day',
    'data.statistics.use.jump':
      'She jumps three times: 3.10 m, 3.35 m and 3.25 m. Together that is 9.70 m, about 3.23 m per jump on average.',
    'data.statistics.use.marks.who': 'A student with his own marks',
    'data.statistics.use.marks':
      'In maths he has the marks 4.5, 5, 5.5 and 4, a mean of 4.75. How does the next test change the average?',
    'data.statistics.use.marks.slider': 'Next mark',
    'data.statistics.use.marks.mean': 'New mean',
    'data.statistics.use.machine.who': 'A polymechanic in training',
    'data.statistics.use.machine':
      'He measures five milled parts: 20.02, 19.98, 20.01, 20.00 and 19.99 mm. The mean of 20.00 mm shows that the machine is set correctly. The range of 0.04 mm shows how precisely it works.',
    'data.statistics.use.rent.who': 'A social worker',
    'data.statistics.use.rent':
      'She describes the rents in a neighbourhood. A few very expensive flats raise the mean a lot. So she quotes the median: half the flats cost less, half cost more.',
  },
  rm: {
    'data.statistics.list-sep': ', ',
    'data.statistics.unknown': 'ina valur nunenconuschenta',
    'data.statistics.day': '{i, select, 1 {Gli} 2 {Ma} 3 {Me} 4 {Gie} 5 {Ve} 6 {So} other {Du}}',
    'data.statistics.cat':
      '{ctx, select, goals {Gieu {i}} points {Gieu {i}} apples {Planta {i}} sunflowers {Flur {i}} jump {Emprova {i}} sprint {Cursa {i}} other {{i}}}',
    'data.statistics.head':
      '{ctx, select, towers {Tur} goals {Gieu} points {Gieu} apples {Planta} sunflowers {Flur} jump {Emprova} sprint {Cursa} other {Di}}',
    'data.statistics.vhead':
      '{ctx, select, towers {Cubs} goals {Gols} points {Puncts} apples {Mailas} sunflowers {Autezza (cm)} jump {Ladezza (m)} sprint {Temp (s)} rain {Plievg. (mm)} reading {Minutas} other {Temp. (°C)}}',
    'data.statistics.data':
      '{ctx, select, towers {Las turs èn {list} cubs autas.} goals {Gols per gieu: {list}.} rain {Plievgia per di en mm: {list}.} reading {Temp da leger per di en minutas: {list}.} apples {Mailas per planta en in iert da plantas autas: {list}.} sunflowers {Autezza dals girasols en cm: {list}.} points {Puncts per gieu d’unihockey: {list}.} jump {Sigls en ladezza al di da sport en m: {list}.} sprint {Temps sur 60 m en secundas: {list}.} other {Temperaturas maximalas a Lugano en °C: {list}.}}',
    'data.statistics.unit.cubes': 'cubs',
    'data.statistics.unit.mm': 'mm',
    'data.statistics.unit.min': 'min',
    'data.statistics.unit.cm': 'cm',
    'data.statistics.unit.m': 'm',
    'data.statistics.unit.s': 's',
    'data.statistics.unit.deg': '°C',
    'data.mean.prompt': '{data} Quant gronda è la media?',
    'data.mean.prompt.towers':
      'Egualisescha las turs, fin che tuttas èn tuttina autas. Quants cubs ha lura mintga tur?',
    'data.mean.prompt.chart':
      '{ctx, select, goals {Il diagram mussa ils gols per gieu.} rain {Il diagram mussa la plievgia per di en mm.} apples {Il diagram mussa las mailas per planta.} other {Il diagram mussa ils puncts per gieu.}} Quant gronda è la media?',
    'data.mean.prompt.table':
      '{ctx, select, goals {La tabella mussa ils gols per gieu.} rain {La tabella mussa la plievgia per di en mm.} apples {La tabella mussa las mailas per planta.} other {La tabella mussa ils puncts per gieu.}} Quant gronda è la media?',
    'data.mean.prompt.missing': '{data} La media è {mean}. Tge valur manca?',
    'data.mean.prompt.groups':
      'Al di da sport siglia la gruppa A en media {m1} m lunsch, la gruppa B {m2} m. La gruppa A ha {c1} uffants, la gruppa B {c2}. Quant lunsch siglian tut ils {total} uffants en media?',
    'data.mean.step.sum': 'Fa la summa da tut las {n} valurs: {eq}.',
    'data.mean.step.zeros': 'Era las valurs 0 quintan: I èn {n} valurs.',
    'data.mean.step.divide': 'Divida la summa tras il dumber da valurs: {eq}.',
    'data.mean.step.evened': 'Egualisà è mintga tur {mean} cubs auta. La media è {mean}.',
    'data.mean.step.check':
      'Controlla: La media {mean} è tranter la pli pitschna valur {min} e la pli gronda valur {max}.',
    'data.mean.step.total': '{n} valurs cun la media {mean} dattan ensemen {eq}.',
    'data.mean.step.known': 'Las valurs enconuschentas dattan ensemen {eq}.',
    'data.mean.step.missing': 'I manca {eq}.',
    'data.mean.step.group': 'Gruppa {g} ensemen: {eq}.',
    'data.mean.step.all': 'Tut ils {total} uffants ensemen: {eq}.',
    'data.mean.hint.towers': 'Prenda cubs da las turs autas e metta quels sin las bassas.',
    'data.mean.hint.rule': 'Fa la summa da tut las valurs e divida tras il dumber da valurs.',
    'data.mean.hint.sum': 'I èn {n} valurs. Lur summa è {sum}.',
    'data.mean.hint.total': 'Quant gronda sto la summa da tut las valurs esser?',
    'data.mean.hint.total-value': '{n} valurs cun la media {mean} dattan ensemen {total}.',
    'data.mean.hint.groups':
      'Quinta l’emprim, quant lunsch che mintga gruppa siglia ensemen. Divida lura tras tut ils uffants.',
    'data.mean.hint.group': 'Gruppa A: {c} uffants giada {m} m fa {s} m.',
    'data.mean.feedback.sum-only':
      'Quai è la summa. Partescha anc {sum} gist sin tut las {n} valurs.',
    'data.mean.feedback.zero-skipped':
      'Era las valurs 0 quintan: In gieu senza gol è tuttina in gieu. Divida tras tut las {n} valurs.',
    'data.mean.feedback.wrong-count':
      'Dumbra anc ina giada las valurs: I èn {n}. Numerescha ellas cun far la summa.',
    'data.mean.feedback.median-given':
      'Quai è la valur en il center, il median. Per la media dividas ti la summa {sum} tras {n}.',
    'data.mean.feedback.missing-as-mean':
      'La valur che manca n’è betg simplamain la media. {n} valurs cun la media {mean} dattan ensemen {total}. Tge manca anc?',
    'data.mean.feedback.mean-of-means':
      'Las gruppas n’èn betg tuttina grondas. Quinta l’emprim la summa da mintga gruppa e divida tras tut ils uffants.',
    'data.mean.lesson.towers':
      'Trais turs èn 3, 5 e 7 cubs autas. Prenda in cub da la tur cun 7 e metta el sin la tur cun 3.',
    'data.mean.lesson.evened':
      'Ussa èn tuttas trais turs 5 cubs autas. La media è 5. Nagin cub n’è vegnì tiers e nagin n’è ì davent.',
    'data.mean.lesson.share':
      'Quatter uffants rimnan 4, 7, 7 e 10 kg palpiri vegl. Ensemen èn quai {sum} kg. Sch’els avessan tuts rimnà tuttina bler, fissan quai {mean} kg per uffant. Quai è la media: summa tras dumber da valurs.',
    'data.median.prompt': '{data} Quant grond è il median?',
    'data.median.prompt.range': '{data} Quant gronda è la spanna?',
    'data.median.prompt.range-chart':
      '{ctx, select, rain {Il diagram mussa la plievgia per di en mm.} reading {Il diagram mussa il temp da leger per di en minutas.} apples {Il diagram mussa las mailas per planta.} sunflowers {Il diagram mussa l’autezza dals girasols en cm.} points {Il diagram mussa ils puncts per gieu.} other {Il diagram mussa las temperaturas maximalas a Lugano en °C.}} Quant gronda è la spanna?',
    'data.median.prompt.outlier':
      '{data} Ussa vegn la pli gronda valur {old} remplazzada tras {new}. Tge sa mida dapli?',
    'data.median.option.mean': 'la media',
    'data.median.option.median': 'il median',
    'data.median.option.same': 'omadus tuttina fitg',
    'data.median.step.sort': 'Ordinescha las valurs tenor la grondezza: {list}.',
    'data.median.step.sorted-already': 'Las valurs èn gia ordinadas tenor la grondezza.',
    'data.median.step.odd': 'I èn {n} valurs. En il center è la {k}. valur: Il median è {median}.',
    'data.median.step.even': 'I èn {n} valurs. En il center èn duas valurs: {a} e {b}.',
    'data.median.step.halfway': 'Il median è exactamain tranter ellas: {eq}.',
    'data.median.step.range': 'Spanna: la pli gronda minus la pli pitschna valur, {eq}.',
    'data.median.step.outlier-mean': 'Media avant: {before}. Suenter: {after}.',
    'data.median.step.outlier-median':
      'Ordinà: {list}. La gronda valur è dal tut a la fin, il center resta il medem: Il median è avant e suenter {median}.',
    'data.median.step.outlier-result':
      'La media sa mida dapli. Ina valur extrema sposta la media, il median strusch.',
    'data.median.hint.sort': 'Ordinescha l’emprim las valurs tenor la grondezza.',
    'data.median.hint.odd': 'I èn {n} valurs. Il median è la {k}. valur.',
    'data.median.hint.even':
      'I èn {n} valurs. Il median è en il center tranter la {k}. e la {k1}. valur.',
    'data.median.hint.range': 'Tschertga la pli gronda e la pli pitschna valur.',
    'data.median.hint.range-values': 'La pli gronda valur è {max}, la pli pitschna {min}.',
    'data.median.hint.outlier':
      'Quant fitg sa mida la summa? E tge valur è en il center suenter l’ordinar?',
    'data.median.hint.outlier-middle':
      'Suenter l’ordinar è la pli gronda valur a la fin, tuttina quant gronda ch’ella è.',
    'data.median.feedback.unsorted':
      'Ti has prendì il center da la glista, sco ch’ella è scritta. Ordinescha l’emprim: {list}.',
    'data.median.feedback.even-one-middle':
      'Tar in dumber pèr da valurs èn duas valurs en il center: {a} e {b}. Il median è exactamain tranter ellas, tar {mid}.',
    'data.median.feedback.position':
      '{k} è il lieu en il center, betg la valur là. Tge valur è en quest lieu?',
    'data.median.feedback.range-as-max':
      'Quai è la pli gronda valur. La spanna è la pli gronda minus la pli pitschna valur.',
    'data.median.feedback.mean-given':
      'Quai è la media. Per il median ordineschas ti las valurs e prendas quella en il center.',
    'data.median.lesson.row':
      'Stai en ina retscha tenor la grondezza. L’uffant en il center è il median: Ina mesadad è pli pitschna, l’autra pli gronda. Sch’in visitader fitg grond vegn a la fin, resta il center il medem.',
    'data.median.lesson.even':
      'Tar in dumber pèr da valurs èn duas en il center. Il median è exactamain tranter ellas.',
    'data.statistics.summary.h-mean': 'Media',
    'data.statistics.summary.mean':
      'Media = summa da tut las valurs tras il dumber da valurs. Valurs 0 quintan era. La media è tranter la pli pitschna e la pli gronda valur.',
    'data.statistics.summary.towers': 'Turs cun 3, 5 e 7 cubs …',
    'data.statistics.summary.evened': '… egualisadas: Mintga tur ha 5 cubs.',
    'data.statistics.summary.missing':
      'Valur che manca: Il dumber da valurs giada la media dat la summa. Subtrahescha las valurs enconuschentas. Exempel: media 6 da 4, 5 e ?.',
    'data.statistics.summary.h-median': 'Median e spanna',
    'data.statistics.summary.median':
      'Median: Ordinescha las valurs tenor la grondezza e prenda quella en il center. Tar in dumber pèr è el tranter las duas valurs dal center.',
    'data.statistics.summary.range':
      'Spanna = la pli gronda minus la pli pitschna valur. Per 3, 5, 8 e 20:',
    'data.statistics.summary.outlier':
      'Ina valur extrema sposta fitg la media, il median strusch: 3, 5, 8, 20 e 400 han la media 87.2 ed il median 8.',
    'data.statistics.word.mean': 'media',
    'data.statistics.word.mean.meaning': 'La summa da tut las valurs tras il dumber da valurs.',
    'data.statistics.word.median': 'median',
    'data.statistics.word.median.meaning': 'La valur en il center, sche las valurs èn ordinadas.',
    'data.statistics.word.range': 'spanna',
    'data.statistics.word.range.meaning': 'La pli gronda minus la pli pitschna valur.',
    'data.statistics.word.outlier': 'valur extrema',
    'data.statistics.word.outlier.meaning': 'Ina valur lunsch davent da tut las autras.',
    'data.statistics.word.even-out': 'egualisar',
    'data.statistics.word.even-out.meaning': 'Repartir uschia che tuts han tuttina bler.',
    'data.statistics.use.jump.who': 'Ina scolara avant il di da sport',
    'data.statistics.use.jump':
      'Ella siglia trais giadas: 3.10 m, 3.35 m e 3.25 m. Ensemen èn quai 9.70 m, en media var 3.23 m per sigl.',
    'data.statistics.use.marks.who': 'In scolar cun sias atgnas notas',
    'data.statistics.use.marks':
      'En matematica ha el las notas 4.5, 5, 5.5 e 4, en media 4.75. Co mida il proxim test la media?',
    'data.statistics.use.marks.slider': 'Proxima nota',
    'data.statistics.use.marks.mean': 'Nova media',
    'data.statistics.use.machine.who': 'In polimecanicher AFC',
    'data.statistics.use.machine':
      'El mesira tschintg parts fresadas: 20.02, 19.98, 20.01, 20.00 e 19.99 mm. La media 20.00 mm mussa che la maschina è drizzada endretg. La spanna 0.04 mm mussa quant exact ch’ella lavura.',
    'data.statistics.use.rent.who': 'Ina lavurera sociala',
    'data.statistics.use.rent':
      'Ella descriva ils fits en in quartier. Paucas abitaziuns fitg charas auzan fitg la media. Perquai numna ella il median: La mesadad da las abitaziuns custa main, la mesadad dapli.',
  },
}
