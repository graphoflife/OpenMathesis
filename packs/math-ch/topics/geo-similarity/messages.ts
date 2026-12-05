/**
 * Messages of geo.similarity (vocabulary: theory.md section 9). de-CH and en
 * are written; fr-CH, it-CH and rm are translated (Romansh goes to the
 * native review, gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.similarity.unit.cm': 'cm',
    'geo.similarity.unit.m': 'm',
    'geo.similarity.unit.cm2': 'cm²',
    'geo.similarity.unit.deg': '°',
    'geo.similarity.original': 'Original',
    'geo.similarity.image': 'Bild',
    'geo.enlarge.prompt.grid':
      'Die Figur links wird mit dem Faktor {k} vergrössert. Wie lang wird die Seite mit dem Fragezeichen?',
    'geo.enlarge.prompt.reduce':
      'Das Rechteck links wird mit dem Faktor {k} verkleinert. Wie lang wird die Seite mit dem Fragezeichen?',
    'geo.enlarge.prompt.factor':
      'Eine Strecke ist im Original {a} cm lang, im Bild {b} cm. Wie gross ist der Streckfaktor k?',
    'geo.enlarge.prompt.angle':
      'Das Dreieck wird mit dem Faktor {k} vergrössert. Der markierte Winkel ist im Original {alpha}° gross. Wie gross ist er im Bild?',
    'geo.enlarge.prompt.angle.spoken':
      'Das Dreieck wird mit dem Faktor {k} vergrössert. Der markierte Winkel ist im Original {alpha} Grad gross. Wie gross ist er im Bild?',
    'geo.enlarge.prompt.area':
      'Eine Figur hat eine Fläche von {A} cm². Sie wird mit dem Faktor {k} {dir, select, up {vergrössert} other {verkleinert}}. Wie gross ist die Fläche des Bildes?',
    'geo.enlarge.prompt.area.spoken':
      'Eine Figur hat eine Fläche von {A} Quadratzentimetern. Sie wird mit dem Faktor {k} {dir, select, up {vergrössert} other {verkleinert}}. Wie gross ist die Fläche des Bildes?',
    'geo.enlarge.prompt.choose': 'Welche Figur ist eine Vergrösserung des Originals?',
    'geo.enlarge.step.times':
      'Vergrössern mit dem Faktor {k} heisst: Jede Länge wird mal {k} genommen.',
    'geo.enlarge.step.side': 'Die gesuchte Seite: {eq}. Sie ist {r} cm lang.',
    'geo.enlarge.step.check': 'Das passt zur Seite, die im Bild gegeben ist: {eq}.',
    'geo.enlarge.step.reduce':
      'Der Faktor {k} heisst: Jede Länge wird durch {n} geteilt. Das Bild wird kleiner.',
    'geo.enlarge.step.factor-rule': 'Der Streckfaktor ist k = Bild : Original.',
    'geo.enlarge.step.factor-rule.spoken':
      'Der Streckfaktor ist die Länge im Bild geteilt durch die Länge im Original.',
    'geo.enlarge.step.factor': 'Rechne: {eq}.',
    'geo.enlarge.step.factor-check':
      '{dir, select, up {k = {k} ist grösser als 1: Die Figur wird vergrössert.} other {k = {k} ist kleiner als 1: Die Figur wird verkleinert.}}',
    'geo.enlarge.step.angle':
      'Beim Vergrössern ändert sich die Form nicht. Darum bleiben alle Winkel gleich gross.',
    'geo.enlarge.step.angle-result': 'Der Winkel im Bild ist auch {alpha}° gross.',
    'geo.enlarge.step.angle-result.spoken': 'Der Winkel im Bild ist auch {alpha} Grad gross.',
    'geo.enlarge.step.area-k2':
      'Länge und Breite werden beide mal {k} genommen. Die Fläche wird darum mal {eq} genommen.',
    'geo.enlarge.step.area': 'Fläche des Bildes: {eq}. Das sind {r} cm².',
    'geo.enlarge.step.area.spoken': 'Fläche des Bildes: {eq}. Das sind {r} Quadratzentimeter.',
    'geo.enlarge.step.choose-rule':
      'Bei einer Vergrösserung werden alle Seiten mit demselben Faktor multipliziert.',
    'geo.enlarge.step.choose-right':
      'Das Original ist {a} mal {b} Häuschen gross. Figur {L} ist {a2} mal {b2} Häuschen: Beide Seiten sind doppelt so lang. {L} ist die Vergrösserung.',
    'geo.enlarge.step.choose-added':
      'Bei Figur {L} ({a2} mal {b2} Häuschen) {s, plural, one {kam bei beiden Seiten # Häuschen} other {kamen bei beiden Seiten # Häuschen}} dazu. Das ist keine Vergrösserung: Die Form ändert sich.',
    'geo.enlarge.hint.times':
      'Beim Vergrössern wird jede Länge mit demselben Faktor multipliziert.',
    'geo.enlarge.hint.side': 'Rechne {x} cm mal {k}.',
    'geo.enlarge.hint.shorter': 'Beim Verkleinern wird jede Seite kürzer.',
    'geo.enlarge.hint.divide': 'Rechne {x} cm durch {n}.',
    'geo.enlarge.hint.factor':
      'Mit welcher Zahl musst du die Länge im Original multiplizieren, damit die Länge im Bild herauskommt?',
    'geo.enlarge.hint.factor-calc': 'Rechne {b} : {a}.',
    'geo.enlarge.hint.factor-calc.spoken': 'Rechne {b} geteilt durch {a}.',
    'geo.enlarge.hint.shape': 'Beim Vergrössern bleibt die Form gleich.',
    'geo.enlarge.hint.angle': 'Wird ein Winkel grösser, wenn du das Dreieck grösser zeichnest?',
    'geo.enlarge.hint.area':
      'Denke an Kopien: Wie oft passt {dir, select, up {das Original in das Bild} other {das Bild in das Original}}?',
    'geo.enlarge.hint.area-k2': 'Die Fläche wird mit {k} mal {k} multipliziert.',
    'geo.enlarge.hint.choose':
      'Das Original ist {a} mal {b} Häuschen. Suche die Figur, bei der beide Seiten doppelt so lang sind.',
    'geo.enlarge.feedback.added':
      'Beim Vergrössern wird multipliziert, nicht addiert. Zählst du bei jeder Seite gleich viel dazu, ändert sich die Form. Bestimme zuerst den Faktor.',
    'geo.enlarge.feedback.added-choice':
      'Bei dieser Figur kam bei beiden Seiten gleich viel dazu. Dadurch ändert sich die Form: Das ist keine Vergrösserung. Beide Seiten müssen mit derselben Zahl multipliziert werden.',
    'geo.enlarge.feedback.reduce-multiplied':
      'Beim Verkleinern wird jede Seite kürzer. Der Faktor {k} heisst: durch {n} teilen.',
    'geo.enlarge.feedback.factor-inverted':
      'Du hast Original durch Bild gerechnet. Der Streckfaktor ist Bild : Original. Prüfe: Wird die Figur grösser, ist k grösser als 1.',
    'geo.enlarge.feedback.factor-inverted.spoken':
      'Du hast Original durch Bild gerechnet. Der Streckfaktor ist Bild geteilt durch Original. Prüfe: Wird die Figur grösser, ist k grösser als 1.',
    'geo.enlarge.feedback.angle-scaled':
      'Die Winkel werden nicht mit dem Faktor multipliziert. Die Form bleibt gleich, also bleiben auch die Winkel gleich gross.',
    'geo.enlarge.feedback.area-k':
      'Die Fläche wird nicht mit {k} multipliziert, sondern mit {k} mal {k}: Länge und Breite werden beide mal {k} genommen. {dir, select, up {Zähle, wie oft das Original in das Bild passt.} other {Zähle, wie oft das Bild in das Original passt.}}',
    'geo.enlarge.lesson.times':
      'Vergrössern heisst: Jede Länge wird mit demselben Faktor k multipliziert. Aus 4 cm werden 10 cm, also ist k = {eq}. Dann werden aus 6 cm {eq2} cm.',
    'geo.enlarge.lesson.reduce':
      'Ist k kleiner als 1, wird die Figur kleiner. Mit dem Faktor {k} wird jede Länge halb so lang.',
    'geo.enlarge.lesson.photo':
      'Ein Foto wird grösser gedruckt. Breite und Höhe wachsen mit demselben Faktor: Aus 2 cm × 3 cm werden 4 cm × 6 cm. Zählst du bei beiden Seiten 2 cm dazu, entstehen 4 cm × 5 cm: Das Bild ist gestaucht.',
    'geo.enlarge.lesson.photo.spoken':
      'Ein Foto wird grösser gedruckt. Breite und Höhe wachsen mit demselben Faktor: Aus 2 mal 3 Zentimetern werden 4 mal 6 Zentimeter. Zählst du bei beiden Seiten 2 Zentimeter dazu, entstehen 4 mal 5 Zentimeter: Das Bild ist gestaucht.',
    'geo.enlarge.lesson.photo-check':
      'So prüfst du: Teile in jeder Figur die kurze Seite durch die lange. 2 : 3 und 4 : 6 sind gleich, 4 : 5 ist anders.',
    'geo.enlarge.lesson.photo-check.spoken':
      'So prüfst du: Teile in jeder Figur die kurze Seite durch die lange. 2 zu 3 und 4 zu 6 sind gleich, 4 zu 5 ist anders.',
    'geo.enlarge.lesson.area':
      'Vergrössere ein Quadrat mit dem Faktor 3. Im grossen Quadrat haben 3 Reihen mit je 3 kleinen Quadraten Platz: 9 Kopien, nicht 3. Flächen werden mit k mal k multipliziert.',
    'geo.enlarge.lesson.angles':
      'Winkel bleiben beim Vergrössern und Verkleinern gleich gross. Darum behält die Figur ihre Form.',
    'geo.similar.prompt.decide':
      'Ein Rechteck ist {a} cm × {b} cm gross, ein anderes {c} cm × {d} cm. Sind die beiden Rechtecke ähnlich?',
    'geo.similar.prompt.decide.spoken':
      'Ein Rechteck ist {a} mal {b} Zentimeter gross, ein anderes {c} mal {d} Zentimeter. Sind die beiden Rechtecke ähnlich?',
    'geo.similar.option.similar': 'Ja, ähnlich',
    'geo.similar.option.not': 'Nein, nicht ähnlich',
    'geo.similar.prompt.ratio':
      'Ein Rechteck ist {a} cm × {b} cm gross. Gib das Verhältnis kurze Seite : lange Seite als vollständig gekürzten Bruch an.',
    'geo.similar.prompt.ratio.spoken':
      'Ein Rechteck ist {a} mal {b} Zentimeter gross. Gib das Verhältnis kurze Seite zu lange Seite als vollständig gekürzten Bruch an.',
    'geo.similar.prompt.triangle':
      'Die beiden Dreiecke sind ähnlich{how, select, mirror {, das zweite ist gespiegelt} turn {, das zweite ist gedreht} other {}}. Gleich markierte Winkel sind gleich gross. Wie lang ist die Seite mit dem Fragezeichen?',
    'geo.similar.prompt.shadow':
      'Ein Stab von {s} m Höhe wirft einen Schatten von {sh} m. Zur gleichen Zeit wirft ein Baum einen Schatten von {S} m. Wie hoch ist der Baum?',
    'geo.similar.prompt.rays':
      'Zwei Strahlen gehen von Z aus. Die Strecken AB und A′B′ sind parallel. Wie lang ist A′B′?',
    'geo.similar.prompt.rays.spoken':
      'Zwei Strahlen gehen von Z aus. Die Strecken A B und A Strich B Strich sind parallel. Wie lang ist A Strich B Strich?',
    'geo.similar.step.ratio-rule':
      'Vergleiche in beiden Rechtecken das Verhältnis kurze Seite : lange Seite.',
    'geo.similar.step.ratio-rule.spoken':
      'Vergleiche in beiden Rechtecken das Verhältnis kurze Seite zu lange Seite.',
    'geo.similar.step.ratio': '{a} : {b} als Bruch: {eq}',
    'geo.similar.step.ratio.spoken': '{a} zu {b} als Bruch: {eq}',
    'geo.similar.step.similar':
      'Die Verhältnisse sind gleich: Die Rechtecke sind ähnlich. Jede Seite wurde mal {k} genommen.',
    'geo.similar.step.not-similar':
      'Die Verhältnisse sind verschieden: Die Rechtecke sind nicht ähnlich. Es reicht nicht, wenn nur eine Seite passt.',
    'geo.similar.step.ratio-write': 'Kurze Seite : lange Seite = {eq}',
    'geo.similar.step.ratio-write.spoken': 'Kurze Seite zu lange Seite: {eq}',
    'geo.similar.step.ratio-reduce': 'Kürze mit {g}: {eq}',
    'geo.similar.step.ratio-similar':
      'Jedes Rechteck mit dem Verhältnis {f} ist dazu ähnlich, zum Beispiel {c} cm × {d} cm.',
    'geo.similar.step.ratio-similar.spoken':
      'Jedes Rechteck mit dem Verhältnis {f} ist dazu ähnlich, zum Beispiel {c} mal {d} Zentimeter.',
    'geo.similar.step.match':
      'Entsprechende Seiten liegen gegenüber von gleichen Winkeln{how, select, same {} other {, nicht unbedingt an der gleichen Stelle}}: {s1} gehört zu {t1}, {s2} gehört zu {t2}.',
    'geo.similar.step.factor': 'Streckfaktor: {eq}',
    'geo.similar.step.side': '{side}: {eq} cm',
    'geo.similar.step.shadow':
      'Die Sonnenstrahlen sind parallel. Stab und Schatten bilden ein Dreieck, das zum Dreieck aus Baum und Schatten ähnlich ist.',
    'geo.similar.step.tree': 'Höhe des Baums: {eq} m',
    'geo.similar.step.rays':
      'Weil AB und A′B′ parallel sind, sind die Dreiecke ZAB und ZA′B′ ähnlich.',
    'geo.similar.step.rays.spoken':
      'Weil A B und A Strich B Strich parallel sind, sind die Dreiecke Z A B und Z A Strich B Strich ähnlich.',
    'geo.similar.step.rays-total': 'ZA′ = {eq} cm',
    'geo.similar.step.rays-total.spoken': 'Z A Strich: {eq} Zentimeter',
    'geo.similar.hint.both':
      'Bei ähnlichen Rechtecken werden beide Seiten mit demselben Faktor multipliziert.',
    'geo.similar.hint.ratio':
      'Teile in jedem Rechteck die kurze Seite durch die lange und vergleiche.',
    'geo.similar.hint.ratio-write':
      'Die kurze Seite kommt in den Zähler, die lange Seite in den Nenner.',
    'geo.similar.hint.reduce': 'Kürze, bis nur noch 1 Zähler und Nenner teilt.',
    'geo.similar.hint.match': 'Suche die Seiten, die gegenüber von gleichen Winkeln liegen.',
    'geo.similar.hint.factor': 'Bestimme den Streckfaktor aus {s1} und {t1}.',
    'geo.similar.hint.shadow': 'Stab mit Schatten und Baum mit Schatten bilden ähnliche Dreiecke.',
    'geo.similar.hint.shadow-factor':
      'Wie oft ist der Schatten des Baums so lang wie der Schatten des Stabs?',
    'geo.similar.hint.rays': 'Die Dreiecke ZAB und ZA′B′ sind ähnlich.',
    'geo.similar.hint.rays.spoken': 'Die Dreiecke Z A B und Z A Strich B Strich sind ähnlich.',
    'geo.similar.hint.rays-total': 'Rechne zuerst ZA′ = ZA + AA′.',
    'geo.similar.hint.rays-total.spoken': 'Rechne zuerst Z A Strich, also Z A plus A A Strich.',
    'geo.similar.feedback.one-ratio':
      'Es reicht nicht, dass eine Seite passt. Bei ähnlichen Rechtecken werden beide Seiten mit demselben Faktor multipliziert. Vergleiche kurze Seite : lange Seite in beiden.',
    'geo.similar.feedback.one-ratio.spoken':
      'Es reicht nicht, dass eine Seite passt. Bei ähnlichen Rechtecken werden beide Seiten mit demselben Faktor multipliziert. Vergleiche kurze Seite zu lange Seite in beiden.',
    'geo.similar.feedback.added':
      'Bei ähnlichen Figuren wird multipliziert, nicht addiert. Bestimme zuerst den Streckfaktor aus zwei entsprechenden Seiten.',
    'geo.similar.feedback.wrong-pair':
      'Du hast die Seiten nach ihrer Lage auf dem Bild zugeordnet. Entsprechende Seiten liegen gegenüber von gleichen Winkeln: {s} gehört zu {t}.',
    'geo.similar.lesson.ratios':
      'Zwei Figuren sind ähnlich, wenn die eine eine Vergrösserung oder Verkleinerung der anderen ist. Bei Rechtecken vergleichst du kurze Seite : lange Seite. 4 cm × 6 cm und 6 cm × 9 cm sind ähnlich: {eq1} und {eq2}. 6 cm × 8 cm ist es nicht: {eq3}.',
    'geo.similar.lesson.ratios.spoken':
      'Zwei Figuren sind ähnlich, wenn die eine eine Vergrösserung oder Verkleinerung der anderen ist. Bei Rechtecken vergleichst du kurze Seite zu lange Seite. 4 mal 6 und 6 mal 9 Zentimeter sind ähnlich: {eq1} und {eq2}. 6 mal 8 Zentimeter ist es nicht: {eq3}.',
    'geo.similar.lesson.match':
      'Bei ähnlichen Dreiecken sind entsprechende Winkel gleich gross. Entsprechende Seiten liegen gegenüber von gleichen Winkeln. Ist ein Dreieck gedreht oder gespiegelt, achte auf die Winkel, nicht auf die Lage.',
    'geo.similarity.summary.h-enlarge': 'Vergrössern und verkleinern',
    'geo.similarity.summary.enlarge-rule':
      'Jede Länge wird mit demselben Streckfaktor k multipliziert. k grösser als 1 vergrössert, k kleiner als 1 verkleinert. Den Faktor findest du so: k = Bild : Original.',
    'geo.similarity.summary.enlarge-rule.spoken':
      'Jede Länge wird mit demselben Streckfaktor k multipliziert. k grösser als 1 vergrössert, k kleiner als 1 verkleinert. Den Faktor findest du so: Bild geteilt durch Original.',
    'geo.similarity.summary.enlarge-table':
      'Ein Rechteck von 4 cm × 6 cm, mit k = {k} vergrössert: 10 cm × 15 cm.',
    'geo.similarity.summary.enlarge-table.spoken':
      'Ein Rechteck von 4 mal 6 Zentimetern, mit k = {k} vergrössert: 10 mal 15 Zentimeter.',
    'geo.similarity.summary.photo':
      'Mal, nicht plus: Wer bei beiden Seiten gleich viel dazuzählt, verändert die Form (rechts).',
    'geo.similarity.summary.h-angles-areas': 'Winkel und Flächen',
    'geo.similarity.summary.angles': 'Winkel bleiben gleich gross, die Form ändert sich nicht.',
    'geo.similarity.summary.area-rule': 'Flächen werden mit k mal k multipliziert.',
    'geo.similarity.summary.area-picture': 'Mit dem Faktor 3 passt das Original 9-mal in das Bild.',
    'geo.similarity.summary.h-similar': 'Ähnliche Figuren',
    'geo.similarity.summary.similar-rule':
      'Zwei Figuren sind ähnlich, wenn die eine eine Vergrösserung oder Verkleinerung der anderen ist, auch gedreht oder gespiegelt. Die Winkel sind gleich, und die Seiten haben dasselbe Verhältnis: {eq}.',
    'geo.similarity.word.similar': 'ähnlich',
    'geo.similarity.word.similar.meaning': 'Gleiche Form, aber vielleicht eine andere Grösse.',
    'geo.similarity.word.factor': 'Streckfaktor',
    'geo.similarity.word.factor.meaning': 'Die Zahl k, mit der jede Länge multipliziert wird.',
    'geo.similarity.word.enlargement': 'Vergrösserung',
    'geo.similarity.word.enlargement.meaning':
      'Alle Längen werden mit einem k grösser als 1 multipliziert.',
    'geo.similarity.word.reduction': 'Verkleinerung',
    'geo.similarity.word.reduction.meaning':
      'Alle Längen werden mit einem k kleiner als 1 multipliziert.',
    'geo.similarity.word.corresponding': 'entsprechende Seiten',
    'geo.similarity.word.corresponding.meaning':
      'Seiten, die zueinander gehören. Sie liegen gegenüber von gleichen Winkeln.',
    'geo.similarity.word.ratio': 'Verhältnis',
    'geo.similarity.word.ratio.meaning':
      'Ein Vergleich durch Teilen, zum Beispiel kurze Seite : lange Seite.',
    'geo.similarity.word.ratio.meaning.spoken':
      'Ein Vergleich durch Teilen, zum Beispiel kurze Seite zu lange Seite.',
    'geo.similarity.use.photo.who': 'Im Alltag',
    'geo.similarity.use.photo':
      'Ein Schüler lässt ein Foto von 10 cm × 15 cm im Format 13 cm × 18 cm drucken. Es gilt {eq}, aber {f} lässt sich nicht kürzen. Die Formate sind nicht ähnlich: Ein Streifen wird abgeschnitten, oder es bleibt ein weisser Rand.',
    'geo.similarity.use.photo.spoken':
      'Ein Schüler lässt ein Foto von 10 mal 15 Zentimetern im Format 13 mal 18 Zentimeter drucken. Es gilt {eq}, aber {f} lässt sich nicht kürzen. Die Formate sind nicht ähnlich: Ein Streifen wird abgeschnitten, oder es bleibt ein weisser Rand.',
    'geo.similarity.use.cake.who': 'Beim Backen zu Hause',
    'geo.similarity.use.cake':
      'Ein Rezept ist für eine runde Form mit 20 cm Durchmesser. Die neue Form hat 30 cm, also k = {k}. Die Fläche wächst mit k mal k = {k2}: Es braucht gut doppelt so viel Teig.',
    'geo.similarity.use.cake.slider': 'Durchmesser der neuen Form (cm)',
    'geo.similarity.use.cake.k': 'Streckfaktor k',
    'geo.similarity.use.cake.dough': 'So viel Mal das Rezept',
    'geo.similarity.use.poster.who': 'Polygrafin EFZ',
    'geo.similarity.use.poster':
      'Sie vergrössert ein Layout von A4 ({w} cm × {h} cm) auf A3 ({h} cm × {H} cm). Der Streckfaktor ist etwa {k}, die Fläche verdoppelt sich. Weil A4 und A3 ähnlich sind, passt das Layout, ohne verzerrt zu werden.',
    'geo.similarity.use.poster.spoken':
      'Sie vergrössert ein Layout von A4 ({w} mal {h} Zentimeter) auf A3 ({h} mal {H} Zentimeter). Der Streckfaktor ist etwa {k}, die Fläche verdoppelt sich. Weil A4 und A3 ähnlich sind, passt das Layout, ohne verzerrt zu werden.',
    'geo.similarity.use.plan.who': 'Zeichnerin EFZ, Fachrichtung Architektur',
    'geo.similarity.use.plan':
      'Sie zeichnet einen Grundriss im Massstab 1:50 und ein Detail im Massstab 1:10. Eine Wand von 4 m ist im Grundriss 8 cm lang, im Detail 40 cm. Beide Zeichnungen sind Verkleinerungen der echten Wand.',
    'geo.similarity.use.plan.slider': 'Wandlänge (m)',
    'geo.similarity.use.plan.l50': 'Im Grundriss 1:50',
    'geo.similarity.use.plan.l10': 'Im Detail 1:10',
  },
  'fr-CH': {
    'geo.similarity.unit.cm': 'cm',
    'geo.similarity.unit.m': 'm',
    'geo.similarity.unit.cm2': 'cm²',
    'geo.similarity.unit.deg': '°',
    'geo.similarity.original': 'Original',
    'geo.similarity.image': 'Image',
    'geo.enlarge.prompt.grid':
      'La figure de gauche est agrandie avec le rapport {k}. Quelle sera la longueur du côté avec le point d’interrogation ?',
    'geo.enlarge.prompt.reduce':
      'Le rectangle de gauche est réduit avec le rapport {k}. Quelle sera la longueur du côté avec le point d’interrogation ?',
    'geo.enlarge.prompt.factor':
      'Un segment mesure {a} cm sur l’original et {b} cm sur l’image. Quel est le rapport d’agrandissement k ?',
    'geo.enlarge.prompt.angle':
      'Le triangle est agrandi avec le rapport {k}. L’angle marqué mesure {alpha}° sur l’original. Combien mesure-t-il sur l’image ?',
    'geo.enlarge.prompt.angle.spoken':
      'Le triangle est agrandi avec le rapport {k}. L’angle marqué mesure {alpha} degrés sur l’original. Combien mesure-t-il sur l’image ?',
    'geo.enlarge.prompt.area':
      'Une figure a une aire de {A} cm². Elle est {dir, select, up {agrandie} other {réduite}} avec le rapport {k}. Quelle est l’aire de l’image ?',
    'geo.enlarge.prompt.area.spoken':
      'Une figure a une aire de {A} centimètres carrés. Elle est {dir, select, up {agrandie} other {réduite}} avec le rapport {k}. Quelle est l’aire de l’image ?',
    'geo.enlarge.prompt.choose': 'Quelle figure est un agrandissement de l’original ?',
    'geo.enlarge.step.times':
      'Agrandir avec le rapport {k} veut dire : chaque longueur est multipliée par {k}.',
    'geo.enlarge.step.side': 'Le côté cherché : {eq}. Il mesure {r} cm.',
    'geo.enlarge.step.check': 'Cela correspond au côté donné sur l’image : {eq}.',
    'geo.enlarge.step.reduce':
      'Le rapport {k} veut dire : chaque longueur est divisée par {n}. L’image devient plus petite.',
    'geo.enlarge.step.factor-rule': 'Le rapport d’agrandissement est k = image : original.',
    'geo.enlarge.step.factor-rule.spoken':
      'Le rapport d’agrandissement est la longueur sur l’image divisée par la longueur sur l’original.',
    'geo.enlarge.step.factor': 'Calcule : {eq}.',
    'geo.enlarge.step.factor-check':
      '{dir, select, up {k = {k} est plus grand que 1 : la figure est agrandie.} other {k = {k} est plus petit que 1 : la figure est réduite.}}',
    'geo.enlarge.step.angle':
      'Quand on agrandit, la forme ne change pas. C’est pourquoi tous les angles restent les mêmes.',
    'geo.enlarge.step.angle-result': 'Sur l’image, l’angle mesure aussi {alpha}°.',
    'geo.enlarge.step.angle-result.spoken': 'Sur l’image, l’angle mesure aussi {alpha} degrés.',
    'geo.enlarge.step.area-k2':
      'La longueur et la largeur sont toutes deux multipliées par {k}. L’aire est donc multipliée par {eq}.',
    'geo.enlarge.step.area': 'Aire de l’image : {eq}. Cela fait {r} cm².',
    'geo.enlarge.step.area.spoken': 'Aire de l’image : {eq}. Cela fait {r} centimètres carrés.',
    'geo.enlarge.step.choose-rule':
      'Dans un agrandissement, tous les côtés sont multipliés par le même rapport.',
    'geo.enlarge.step.choose-right':
      'L’original mesure {a} sur {b} carreaux. La figure {L} mesure {a2} sur {b2} carreaux : les deux côtés sont deux fois plus longs. {L} est l’agrandissement.',
    'geo.enlarge.step.choose-added':
      'Pour la figure {L} ({a2} sur {b2} carreaux), on a ajouté {s, plural, one {# carreau} other {# carreaux}} aux deux côtés. Ce n’est pas un agrandissement : la forme change.',
    'geo.enlarge.hint.times':
      'Quand on agrandit, chaque longueur est multipliée par le même rapport.',
    'geo.enlarge.hint.side': 'Calcule {x} cm fois {k}.',
    'geo.enlarge.hint.shorter': 'Quand on réduit, chaque côté devient plus court.',
    'geo.enlarge.hint.divide': 'Calcule {x} cm divisé par {n}.',
    'geo.enlarge.hint.factor':
      'Par quel nombre dois-tu multiplier la longueur de l’original pour obtenir la longueur de l’image ?',
    'geo.enlarge.hint.factor-calc': 'Calcule {b} : {a}.',
    'geo.enlarge.hint.factor-calc.spoken': 'Calcule {b} divisé par {a}.',
    'geo.enlarge.hint.shape': 'Quand on agrandit, la forme reste la même.',
    'geo.enlarge.hint.angle':
      'Un angle devient-il plus grand si tu dessines le triangle plus grand ?',
    'geo.enlarge.hint.area':
      'Pense à des copies : combien de fois {dir, select, up {l’original entre-t-il dans l’image} other {l’image entre-t-elle dans l’original}} ?',
    'geo.enlarge.hint.area-k2': 'L’aire est multipliée par {k} fois {k}.',
    'geo.enlarge.hint.choose':
      'L’original mesure {a} sur {b} carreaux. Cherche la figure dont les deux côtés sont deux fois plus longs.',
    'geo.enlarge.feedback.added':
      'Quand on agrandit, on multiplie, on n’additionne pas. Si tu ajoutes la même chose à chaque côté, la forme change. Trouve d’abord le rapport.',
    'geo.enlarge.feedback.added-choice':
      'Pour cette figure, on a ajouté la même chose aux deux côtés. La forme change : ce n’est pas un agrandissement. Les deux côtés doivent être multipliés par le même nombre.',
    'geo.enlarge.feedback.reduce-multiplied':
      'Quand on réduit, chaque côté devient plus court. Le rapport {k} veut dire : diviser par {n}.',
    'geo.enlarge.feedback.factor-inverted':
      'Tu as calculé original divisé par image. Le rapport d’agrandissement est image : original. Vérifie : si la figure devient plus grande, k est plus grand que 1.',
    'geo.enlarge.feedback.factor-inverted.spoken':
      'Tu as calculé original divisé par image. Le rapport d’agrandissement est image divisée par original. Vérifie : si la figure devient plus grande, k est plus grand que 1.',
    'geo.enlarge.feedback.angle-scaled':
      'Les angles ne sont pas multipliés par le rapport. La forme reste la même, donc les angles restent aussi les mêmes.',
    'geo.enlarge.feedback.area-k':
      'L’aire n’est pas multipliée par {k}, mais par {k} fois {k} : la longueur et la largeur sont toutes deux multipliées par {k}. {dir, select, up {Compte combien de fois l’original entre dans l’image.} other {Compte combien de fois l’image entre dans l’original.}}',
    'geo.enlarge.lesson.times':
      'Agrandir veut dire : chaque longueur est multipliée par le même rapport k. 4 cm deviennent 10 cm, donc k = {eq}. Alors 6 cm deviennent {eq2} cm.',
    'geo.enlarge.lesson.reduce':
      'Si k est plus petit que 1, la figure devient plus petite. Avec le rapport {k}, chaque longueur devient deux fois plus courte.',
    'geo.enlarge.lesson.photo':
      'On imprime une photo en plus grand. La largeur et la hauteur grandissent avec le même rapport : 2 cm × 3 cm deviennent 4 cm × 6 cm. Si tu ajoutes 2 cm aux deux côtés, tu obtiens 4 cm × 5 cm : l’image est écrasée.',
    'geo.enlarge.lesson.photo.spoken':
      'On imprime une photo en plus grand. La largeur et la hauteur grandissent avec le même rapport : 2 sur 3 centimètres deviennent 4 sur 6 centimètres. Si tu ajoutes 2 centimètres aux deux côtés, tu obtiens 4 sur 5 centimètres : l’image est écrasée.',
    'geo.enlarge.lesson.photo-check':
      'Pour vérifier : dans chaque figure, divise le petit côté par le grand. 2 : 3 et 4 : 6 sont égaux, 4 : 5 est différent.',
    'geo.enlarge.lesson.photo-check.spoken':
      'Pour vérifier : dans chaque figure, divise le petit côté par le grand. 2 sur 3 et 4 sur 6 sont égaux, 4 sur 5 est différent.',
    'geo.enlarge.lesson.area':
      'Agrandis un carré avec le rapport 3. Dans le grand carré, il y a 3 rangées de 3 petits carrés : 9 copies, pas 3. Les aires sont multipliées par k fois k.',
    'geo.enlarge.lesson.angles':
      'Les angles restent les mêmes quand on agrandit ou réduit. C’est pourquoi la figure garde sa forme.',
    'geo.similar.prompt.decide':
      'Un rectangle mesure {a} cm × {b} cm, un autre {c} cm × {d} cm. Les deux rectangles sont-ils semblables ?',
    'geo.similar.prompt.decide.spoken':
      'Un rectangle mesure {a} sur {b} centimètres, un autre {c} sur {d} centimètres. Les deux rectangles sont-ils semblables ?',
    'geo.similar.option.similar': 'Oui, semblables',
    'geo.similar.option.not': 'Non, pas semblables',
    'geo.similar.prompt.ratio':
      'Un rectangle mesure {a} cm × {b} cm. Donne le rapport petit côté : grand côté sous forme de fraction irréductible.',
    'geo.similar.prompt.ratio.spoken':
      'Un rectangle mesure {a} sur {b} centimètres. Donne le rapport petit côté sur grand côté sous forme de fraction irréductible.',
    'geo.similar.prompt.triangle':
      'Les deux triangles sont semblables{how, select, mirror {, le second est retourné} turn {, le second est tourné} other {}}. Les angles marqués de la même façon sont égaux. Quelle est la longueur du côté avec le point d’interrogation ?',
    'geo.similar.prompt.shadow':
      'Un bâton de {s} m de haut fait une ombre de {sh} m. Au même moment, un arbre fait une ombre de {S} m. Quelle est la hauteur de l’arbre ?',
    'geo.similar.prompt.rays':
      'Deux demi-droites partent de Z. Les segments AB et A′B′ sont parallèles. Quelle est la longueur de A′B′ ?',
    'geo.similar.prompt.rays.spoken':
      'Deux demi-droites partent de Z. Les segments A B et A prime B prime sont parallèles. Quelle est la longueur de A prime B prime ?',
    'geo.similar.step.ratio-rule':
      'Compare dans les deux rectangles le rapport petit côté : grand côté.',
    'geo.similar.step.ratio-rule.spoken':
      'Compare dans les deux rectangles le rapport petit côté sur grand côté.',
    'geo.similar.step.ratio': '{a} : {b} en fraction : {eq}',
    'geo.similar.step.ratio.spoken': '{a} sur {b} en fraction : {eq}',
    'geo.similar.step.similar':
      'Les rapports sont égaux : les rectangles sont semblables. Chaque côté a été multiplié par {k}.',
    'geo.similar.step.not-similar':
      'Les rapports sont différents : les rectangles ne sont pas semblables. Il ne suffit pas qu’un seul côté corresponde.',
    'geo.similar.step.ratio-write': 'Petit côté : grand côté = {eq}',
    'geo.similar.step.ratio-write.spoken': 'Petit côté sur grand côté : {eq}',
    'geo.similar.step.ratio-reduce': 'Simplifie par {g} : {eq}',
    'geo.similar.step.ratio-similar':
      'Tout rectangle avec le rapport {f} lui est semblable, par exemple {c} cm × {d} cm.',
    'geo.similar.step.ratio-similar.spoken':
      'Tout rectangle avec le rapport {f} lui est semblable, par exemple {c} sur {d} centimètres.',
    'geo.similar.step.match':
      'Les côtés homologues sont en face d’angles égaux{how, select, same {} other {, pas forcément au même endroit}} : {s1} va avec {t1}, {s2} va avec {t2}.',
    'geo.similar.step.factor': 'Rapport d’agrandissement : {eq}',
    'geo.similar.step.side': '{side} : {eq} cm',
    'geo.similar.step.shadow':
      'Les rayons du soleil sont parallèles. Le bâton et son ombre forment un triangle semblable au triangle formé par l’arbre et son ombre.',
    'geo.similar.step.tree': 'Hauteur de l’arbre : {eq} m',
    'geo.similar.step.rays':
      'Comme AB et A′B′ sont parallèles, les triangles ZAB et ZA′B′ sont semblables.',
    'geo.similar.step.rays.spoken':
      'Comme A B et A prime B prime sont parallèles, les triangles Z A B et Z A prime B prime sont semblables.',
    'geo.similar.step.rays-total': 'ZA′ = {eq} cm',
    'geo.similar.step.rays-total.spoken': 'Z A prime : {eq} centimètres',
    'geo.similar.hint.both':
      'Pour des rectangles semblables, les deux côtés sont multipliés par le même rapport.',
    'geo.similar.hint.ratio':
      'Dans chaque rectangle, divise le petit côté par le grand et compare.',
    'geo.similar.hint.ratio-write':
      'Le petit côté va au numérateur, le grand côté au dénominateur.',
    'geo.similar.hint.reduce':
      'Simplifie jusqu’à ce que seul 1 divise le numérateur et le dénominateur.',
    'geo.similar.hint.match': 'Cherche les côtés qui sont en face d’angles égaux.',
    'geo.similar.hint.factor': 'Trouve le rapport d’agrandissement à partir de {s1} et {t1}.',
    'geo.similar.hint.shadow':
      'Le bâton avec son ombre et l’arbre avec son ombre forment des triangles semblables.',
    'geo.similar.hint.shadow-factor':
      'Combien de fois l’ombre du bâton entre-t-elle dans l’ombre de l’arbre ?',
    'geo.similar.hint.rays': 'Les triangles ZAB et ZA′B′ sont semblables.',
    'geo.similar.hint.rays.spoken': 'Les triangles Z A B et Z A prime B prime sont semblables.',
    'geo.similar.hint.rays-total': 'Calcule d’abord ZA′ = ZA + AA′.',
    'geo.similar.hint.rays-total.spoken': 'Calcule d’abord Z A prime, donc Z A plus A A prime.',
    'geo.similar.feedback.one-ratio':
      'Il ne suffit pas qu’un côté corresponde. Pour des rectangles semblables, les deux côtés sont multipliés par le même rapport. Compare petit côté : grand côté dans les deux.',
    'geo.similar.feedback.one-ratio.spoken':
      'Il ne suffit pas qu’un côté corresponde. Pour des rectangles semblables, les deux côtés sont multipliés par le même rapport. Compare petit côté sur grand côté dans les deux.',
    'geo.similar.feedback.added':
      'Pour des figures semblables, on multiplie, on n’additionne pas. Trouve d’abord le rapport d’agrandissement à partir de deux côtés homologues.',
    'geo.similar.feedback.wrong-pair':
      'Tu as associé les côtés selon leur place sur le dessin. Les côtés homologues sont en face d’angles égaux : {s} va avec {t}.',
    'geo.similar.lesson.ratios':
      'Deux figures sont semblables si l’une est un agrandissement ou une réduction de l’autre. Pour des rectangles, tu compares petit côté : grand côté. 4 cm × 6 cm et 6 cm × 9 cm sont semblables : {eq1} et {eq2}. 6 cm × 8 cm ne l’est pas : {eq3}.',
    'geo.similar.lesson.ratios.spoken':
      'Deux figures sont semblables si l’une est un agrandissement ou une réduction de l’autre. Pour des rectangles, tu compares petit côté sur grand côté. 4 sur 6 et 6 sur 9 centimètres sont semblables : {eq1} et {eq2}. 6 sur 8 centimètres ne l’est pas : {eq3}.',
    'geo.similar.lesson.match':
      'Dans des triangles semblables, les angles homologues sont égaux. Les côtés homologues sont en face d’angles égaux. Si un triangle est tourné ou retourné, regarde les angles, pas la position.',
    'geo.similarity.summary.h-enlarge': 'Agrandir et réduire',
    'geo.similarity.summary.enlarge-rule':
      'Chaque longueur est multipliée par le même rapport d’agrandissement k. Avec k plus grand que 1, on agrandit ; avec k plus petit que 1, on réduit. Tu trouves le rapport ainsi : k = image : original.',
    'geo.similarity.summary.enlarge-rule.spoken':
      'Chaque longueur est multipliée par le même rapport d’agrandissement k. Avec k plus grand que 1, on agrandit ; avec k plus petit que 1, on réduit. Tu trouves le rapport ainsi : image divisée par original.',
    'geo.similarity.summary.enlarge-table':
      'Un rectangle de 4 cm × 6 cm, agrandi avec k = {k} : 10 cm × 15 cm.',
    'geo.similarity.summary.enlarge-table.spoken':
      'Un rectangle de 4 sur 6 centimètres, agrandi avec k = {k} : 10 sur 15 centimètres.',
    'geo.similarity.summary.photo':
      'Fois, pas plus : si on ajoute la même chose aux deux côtés, la forme change (à droite).',
    'geo.similarity.summary.h-angles-areas': 'Angles et aires',
    'geo.similarity.summary.angles': 'Les angles restent les mêmes, la forme ne change pas.',
    'geo.similarity.summary.area-rule': 'Les aires sont multipliées par k fois k.',
    'geo.similarity.summary.area-picture':
      'Avec le rapport 3, l’original entre 9 fois dans l’image.',
    'geo.similarity.summary.h-similar': 'Figures semblables',
    'geo.similarity.summary.similar-rule':
      'Deux figures sont semblables si l’une est un agrandissement ou une réduction de l’autre, même tournée ou retournée. Les angles sont égaux et les côtés ont le même rapport : {eq}.',
    'geo.similarity.word.similar': 'semblable',
    'geo.similarity.word.similar.meaning': 'Même forme, mais peut-être une autre taille.',
    'geo.similarity.word.factor': 'rapport d’agrandissement',
    'geo.similarity.word.factor.meaning': 'Le nombre k par lequel chaque longueur est multipliée.',
    'geo.similarity.word.enlargement': 'agrandissement',
    'geo.similarity.word.enlargement.meaning':
      'Toutes les longueurs sont multipliées par un k plus grand que 1.',
    'geo.similarity.word.reduction': 'réduction',
    'geo.similarity.word.reduction.meaning':
      'Toutes les longueurs sont multipliées par un k plus petit que 1.',
    'geo.similarity.word.corresponding': 'côtés homologues',
    'geo.similarity.word.corresponding.meaning':
      'Des côtés qui vont ensemble. Ils sont en face d’angles égaux.',
    'geo.similarity.word.ratio': 'rapport',
    'geo.similarity.word.ratio.meaning':
      'Une comparaison par division, par exemple petit côté : grand côté.',
    'geo.similarity.word.ratio.meaning.spoken':
      'Une comparaison par division, par exemple petit côté sur grand côté.',
    'geo.similarity.use.photo.who': 'Au quotidien',
    'geo.similarity.use.photo':
      'Un élève fait imprimer une photo de 10 cm × 15 cm au format 13 cm × 18 cm. On a {eq}, mais {f} ne se simplifie pas. Les formats ne sont pas semblables : une bande est coupée, ou il reste un bord blanc.',
    'geo.similarity.use.photo.spoken':
      'Un élève fait imprimer une photo de 10 sur 15 centimètres au format 13 sur 18 centimètres. On a {eq}, mais {f} ne se simplifie pas. Les formats ne sont pas semblables : une bande est coupée, ou il reste un bord blanc.',
    'geo.similarity.use.cake.who': 'En pâtisserie à la maison',
    'geo.similarity.use.cake':
      'Une recette est prévue pour un moule rond de 20 cm de diamètre. Le nouveau moule mesure 30 cm, donc k = {k}. L’aire grandit avec k fois k = {k2} : il faut un peu plus de deux fois plus de pâte.',
    'geo.similarity.use.cake.slider': 'Diamètre du nouveau moule (cm)',
    'geo.similarity.use.cake.k': 'Rapport d’agrandissement k',
    'geo.similarity.use.cake.dough': 'Nombre de fois la recette',
    'geo.similarity.use.poster.who': 'Polygraphe CFC',
    'geo.similarity.use.poster':
      'Elle agrandit une mise en page du A4 ({w} cm × {h} cm) au A3 ({h} cm × {H} cm). Le rapport d’agrandissement est d’environ {k}, l’aire double. Comme A4 et A3 sont semblables, la mise en page convient sans être déformée.',
    'geo.similarity.use.poster.spoken':
      'Elle agrandit une mise en page du A4 ({w} sur {h} centimètres) au A3 ({h} sur {H} centimètres). Le rapport d’agrandissement est d’environ {k}, l’aire double. Comme A4 et A3 sont semblables, la mise en page convient sans être déformée.',
    'geo.similarity.use.plan.who': 'Dessinatrice CFC, orientation architecture',
    'geo.similarity.use.plan':
      'Elle dessine un plan à l’échelle 1:50 et un détail à l’échelle 1:10. Un mur de 4 m mesure 8 cm sur le plan et 40 cm sur le détail. Les deux dessins sont des réductions du vrai mur.',
    'geo.similarity.use.plan.slider': 'Longueur du mur (m)',
    'geo.similarity.use.plan.l50': 'Sur le plan 1:50',
    'geo.similarity.use.plan.l10': 'Sur le détail 1:10',
  },
  'it-CH': {
    'geo.similarity.unit.cm': 'cm',
    'geo.similarity.unit.m': 'm',
    'geo.similarity.unit.cm2': 'cm²',
    'geo.similarity.unit.deg': '°',
    'geo.similarity.original': 'Originale',
    'geo.similarity.image': 'Immagine',
    'geo.enlarge.prompt.grid':
      'La figura a sinistra viene ingrandita con il rapporto {k}. Quanto sarà lungo il lato con il punto di domanda?',
    'geo.enlarge.prompt.reduce':
      'Il rettangolo a sinistra viene rimpicciolito con il rapporto {k}. Quanto sarà lungo il lato con il punto di domanda?',
    'geo.enlarge.prompt.factor':
      'Un segmento è lungo {a} cm nell’originale e {b} cm nell’immagine. Quanto vale il rapporto di similitudine k?',
    'geo.enlarge.prompt.angle':
      'Il triangolo viene ingrandito con il rapporto {k}. L’angolo segnato misura {alpha}° nell’originale. Quanto misura nell’immagine?',
    'geo.enlarge.prompt.angle.spoken':
      'Il triangolo viene ingrandito con il rapporto {k}. L’angolo segnato misura {alpha} gradi nell’originale. Quanto misura nell’immagine?',
    'geo.enlarge.prompt.area':
      'Una figura ha un’area di {A} cm². Viene {dir, select, up {ingrandita} other {rimpicciolita}} con il rapporto {k}. Quanto misura l’area dell’immagine?',
    'geo.enlarge.prompt.area.spoken':
      'Una figura ha un’area di {A} centimetri quadrati. Viene {dir, select, up {ingrandita} other {rimpicciolita}} con il rapporto {k}. Quanto misura l’area dell’immagine?',
    'geo.enlarge.prompt.choose': 'Quale figura è un ingrandimento dell’originale?',
    'geo.enlarge.step.times':
      'Ingrandire con il rapporto {k} vuol dire: ogni lunghezza viene moltiplicata per {k}.',
    'geo.enlarge.step.side': 'Il lato cercato: {eq}. È lungo {r} cm.',
    'geo.enlarge.step.check': 'Questo corrisponde al lato dato nell’immagine: {eq}.',
    'geo.enlarge.step.reduce':
      'Il rapporto {k} vuol dire: ogni lunghezza viene divisa per {n}. L’immagine diventa più piccola.',
    'geo.enlarge.step.factor-rule': 'Il rapporto di similitudine è k = immagine : originale.',
    'geo.enlarge.step.factor-rule.spoken':
      'Il rapporto di similitudine è la lunghezza nell’immagine divisa per la lunghezza nell’originale.',
    'geo.enlarge.step.factor': 'Calcola: {eq}.',
    'geo.enlarge.step.factor-check':
      '{dir, select, up {k = {k} è maggiore di 1: la figura viene ingrandita.} other {k = {k} è minore di 1: la figura viene rimpicciolita.}}',
    'geo.enlarge.step.angle':
      'Quando si ingrandisce, la forma non cambia. Per questo tutti gli angoli restano uguali.',
    'geo.enlarge.step.angle-result': 'Anche nell’immagine l’angolo misura {alpha}°.',
    'geo.enlarge.step.angle-result.spoken': 'Anche nell’immagine l’angolo misura {alpha} gradi.',
    'geo.enlarge.step.area-k2':
      'Lunghezza e larghezza vengono entrambe moltiplicate per {k}. Quindi l’area viene moltiplicata per {eq}.',
    'geo.enlarge.step.area': 'Area dell’immagine: {eq}. Sono {r} cm².',
    'geo.enlarge.step.area.spoken': 'Area dell’immagine: {eq}. Sono {r} centimetri quadrati.',
    'geo.enlarge.step.choose-rule':
      'In un ingrandimento tutti i lati vengono moltiplicati per lo stesso rapporto.',
    'geo.enlarge.step.choose-right':
      'L’originale misura {a} per {b} quadretti. La figura {L} misura {a2} per {b2} quadretti: entrambi i lati sono lunghi il doppio. {L} è l’ingrandimento.',
    'geo.enlarge.step.choose-added':
      'Nella figura {L} ({a2} per {b2} quadretti) {s, plural, one {è stato aggiunto # quadretto} other {sono stati aggiunti # quadretti}} a entrambi i lati. Non è un ingrandimento: la forma cambia.',
    'geo.enlarge.hint.times':
      'Quando si ingrandisce, ogni lunghezza viene moltiplicata per lo stesso rapporto.',
    'geo.enlarge.hint.side': 'Calcola {x} cm per {k}.',
    'geo.enlarge.hint.shorter': 'Quando si rimpicciolisce, ogni lato diventa più corto.',
    'geo.enlarge.hint.divide': 'Calcola {x} cm diviso {n}.',
    'geo.enlarge.hint.factor':
      'Per quale numero devi moltiplicare la lunghezza nell’originale per ottenere la lunghezza nell’immagine?',
    'geo.enlarge.hint.factor-calc': 'Calcola {b} : {a}.',
    'geo.enlarge.hint.factor-calc.spoken': 'Calcola {b} diviso {a}.',
    'geo.enlarge.hint.shape': 'Quando si ingrandisce, la forma resta uguale.',
    'geo.enlarge.hint.angle': 'Un angolo diventa più grande se disegni il triangolo più grande?',
    'geo.enlarge.hint.area':
      'Pensa a delle copie: quante volte {dir, select, up {l’originale sta nell’immagine} other {l’immagine sta nell’originale}}?',
    'geo.enlarge.hint.area-k2': 'L’area viene moltiplicata per {k} per {k}.',
    'geo.enlarge.hint.choose':
      'L’originale misura {a} per {b} quadretti. Cerca la figura in cui entrambi i lati sono lunghi il doppio.',
    'geo.enlarge.feedback.added':
      'Quando si ingrandisce si moltiplica, non si addiziona. Se aggiungi la stessa quantità a ogni lato, la forma cambia. Trova prima il rapporto.',
    'geo.enlarge.feedback.added-choice':
      'In questa figura è stata aggiunta la stessa quantità a entrambi i lati. Così la forma cambia: non è un ingrandimento. Entrambi i lati vanno moltiplicati per lo stesso numero.',
    'geo.enlarge.feedback.reduce-multiplied':
      'Quando si rimpicciolisce, ogni lato diventa più corto. Il rapporto {k} vuol dire: dividere per {n}.',
    'geo.enlarge.feedback.factor-inverted':
      'Hai calcolato originale diviso immagine. Il rapporto di similitudine è immagine : originale. Controlla: se la figura diventa più grande, k è maggiore di 1.',
    'geo.enlarge.feedback.factor-inverted.spoken':
      'Hai calcolato originale diviso immagine. Il rapporto di similitudine è immagine diviso originale. Controlla: se la figura diventa più grande, k è maggiore di 1.',
    'geo.enlarge.feedback.angle-scaled':
      'Gli angoli non vengono moltiplicati per il rapporto. La forma resta uguale, quindi anche gli angoli restano uguali.',
    'geo.enlarge.feedback.area-k':
      'L’area non viene moltiplicata per {k}, ma per {k} per {k}: lunghezza e larghezza vengono entrambe moltiplicate per {k}. {dir, select, up {Conta quante volte l’originale sta nell’immagine.} other {Conta quante volte l’immagine sta nell’originale.}}',
    'geo.enlarge.lesson.times':
      'Ingrandire vuol dire: ogni lunghezza viene moltiplicata per lo stesso rapporto k. 4 cm diventano 10 cm, quindi k = {eq}. Allora 6 cm diventano {eq2} cm.',
    'geo.enlarge.lesson.reduce':
      'Se k è minore di 1, la figura diventa più piccola. Con il rapporto {k} ogni lunghezza diventa lunga la metà.',
    'geo.enlarge.lesson.photo':
      'Una foto viene stampata più grande. Larghezza e altezza crescono con lo stesso rapporto: 2 cm × 3 cm diventano 4 cm × 6 cm. Se aggiungi 2 cm a entrambi i lati, ottieni 4 cm × 5 cm: l’immagine è schiacciata.',
    'geo.enlarge.lesson.photo.spoken':
      'Una foto viene stampata più grande. Larghezza e altezza crescono con lo stesso rapporto: 2 per 3 centimetri diventano 4 per 6 centimetri. Se aggiungi 2 centimetri a entrambi i lati, ottieni 4 per 5 centimetri: l’immagine è schiacciata.',
    'geo.enlarge.lesson.photo-check':
      'Per controllare: in ogni figura dividi il lato corto per quello lungo. 2 : 3 e 4 : 6 sono uguali, 4 : 5 è diverso.',
    'geo.enlarge.lesson.photo-check.spoken':
      'Per controllare: in ogni figura dividi il lato corto per quello lungo. 2 diviso 3 e 4 diviso 6 sono uguali, 4 diviso 5 è diverso.',
    'geo.enlarge.lesson.area':
      'Ingrandisci un quadrato con il rapporto 3. Nel quadrato grande ci stanno 3 file di 3 quadrati piccoli: 9 copie, non 3. Le aree vengono moltiplicate per k per k.',
    'geo.enlarge.lesson.angles':
      'Gli angoli restano uguali quando si ingrandisce o si rimpicciolisce. Per questo la figura mantiene la sua forma.',
    'geo.similar.prompt.decide':
      'Un rettangolo misura {a} cm × {b} cm, un altro {c} cm × {d} cm. I due rettangoli sono simili?',
    'geo.similar.prompt.decide.spoken':
      'Un rettangolo misura {a} per {b} centimetri, un altro {c} per {d} centimetri. I due rettangoli sono simili?',
    'geo.similar.option.similar': 'Sì, simili',
    'geo.similar.option.not': 'No, non simili',
    'geo.similar.prompt.ratio':
      'Un rettangolo misura {a} cm × {b} cm. Scrivi il rapporto lato corto : lato lungo come frazione ridotta ai minimi termini.',
    'geo.similar.prompt.ratio.spoken':
      'Un rettangolo misura {a} per {b} centimetri. Scrivi il rapporto lato corto diviso lato lungo come frazione ridotta ai minimi termini.',
    'geo.similar.prompt.triangle':
      'I due triangoli sono simili{how, select, mirror {, il secondo è ribaltato} turn {, il secondo è ruotato} other {}}. Gli angoli segnati allo stesso modo sono uguali. Quanto è lungo il lato con il punto di domanda?',
    'geo.similar.prompt.shadow':
      'Un bastone alto {s} m fa un’ombra di {sh} m. Nello stesso momento un albero fa un’ombra di {S} m. Quanto è alto l’albero?',
    'geo.similar.prompt.rays':
      'Due semirette partono da Z. I segmenti AB e A′B′ sono paralleli. Quanto è lungo A′B′?',
    'geo.similar.prompt.rays.spoken':
      'Due semirette partono da Z. I segmenti A B e A primo B primo sono paralleli. Quanto è lungo A primo B primo?',
    'geo.similar.step.ratio-rule':
      'Confronta nei due rettangoli il rapporto lato corto : lato lungo.',
    'geo.similar.step.ratio-rule.spoken':
      'Confronta nei due rettangoli il rapporto lato corto diviso lato lungo.',
    'geo.similar.step.ratio': '{a} : {b} come frazione: {eq}',
    'geo.similar.step.ratio.spoken': '{a} diviso {b} come frazione: {eq}',
    'geo.similar.step.similar':
      'I rapporti sono uguali: i rettangoli sono simili. Ogni lato è stato moltiplicato per {k}.',
    'geo.similar.step.not-similar':
      'I rapporti sono diversi: i rettangoli non sono simili. Non basta che un solo lato corrisponda.',
    'geo.similar.step.ratio-write': 'Lato corto : lato lungo = {eq}',
    'geo.similar.step.ratio-write.spoken': 'Lato corto diviso lato lungo: {eq}',
    'geo.similar.step.ratio-reduce': 'Semplifica per {g}: {eq}',
    'geo.similar.step.ratio-similar':
      'Ogni rettangolo con il rapporto {f} è simile a questo, per esempio {c} cm × {d} cm.',
    'geo.similar.step.ratio-similar.spoken':
      'Ogni rettangolo con il rapporto {f} è simile a questo, per esempio {c} per {d} centimetri.',
    'geo.similar.step.match':
      'I lati corrispondenti stanno di fronte ad angoli uguali{how, select, same {} other {, non per forza nella stessa posizione}}: {s1} va con {t1}, {s2} va con {t2}.',
    'geo.similar.step.factor': 'Rapporto di similitudine: {eq}',
    'geo.similar.step.side': '{side}: {eq} cm',
    'geo.similar.step.shadow':
      'I raggi del sole sono paralleli. Il bastone e la sua ombra formano un triangolo simile a quello formato dall’albero e dalla sua ombra.',
    'geo.similar.step.tree': 'Altezza dell’albero: {eq} m',
    'geo.similar.step.rays':
      'Poiché AB e A′B′ sono paralleli, i triangoli ZAB e ZA′B′ sono simili.',
    'geo.similar.step.rays.spoken':
      'Poiché A B e A primo B primo sono paralleli, i triangoli Z A B e Z A primo B primo sono simili.',
    'geo.similar.step.rays-total': 'ZA′ = {eq} cm',
    'geo.similar.step.rays-total.spoken': 'Z A primo: {eq} centimetri',
    'geo.similar.hint.both':
      'Nei rettangoli simili entrambi i lati vengono moltiplicati per lo stesso rapporto.',
    'geo.similar.hint.ratio':
      'In ogni rettangolo dividi il lato corto per quello lungo e confronta.',
    'geo.similar.hint.ratio-write':
      'Il lato corto va al numeratore, il lato lungo al denominatore.',
    'geo.similar.hint.reduce': 'Semplifica finché solo 1 divide numeratore e denominatore.',
    'geo.similar.hint.match': 'Cerca i lati che stanno di fronte ad angoli uguali.',
    'geo.similar.hint.factor': 'Trova il rapporto di similitudine da {s1} e {t1}.',
    'geo.similar.hint.shadow':
      'Il bastone con l’ombra e l’albero con l’ombra formano triangoli simili.',
    'geo.similar.hint.shadow-factor':
      'Quante volte l’ombra del bastone sta nell’ombra dell’albero?',
    'geo.similar.hint.rays': 'I triangoli ZAB e ZA′B′ sono simili.',
    'geo.similar.hint.rays.spoken': 'I triangoli Z A B e Z A primo B primo sono simili.',
    'geo.similar.hint.rays-total': 'Calcola prima ZA′ = ZA + AA′.',
    'geo.similar.hint.rays-total.spoken': 'Calcola prima Z A primo, cioè Z A più A A primo.',
    'geo.similar.feedback.one-ratio':
      'Non basta che un lato corrisponda. Nei rettangoli simili entrambi i lati vengono moltiplicati per lo stesso rapporto. Confronta lato corto : lato lungo in tutti e due.',
    'geo.similar.feedback.one-ratio.spoken':
      'Non basta che un lato corrisponda. Nei rettangoli simili entrambi i lati vengono moltiplicati per lo stesso rapporto. Confronta lato corto diviso lato lungo in tutti e due.',
    'geo.similar.feedback.added':
      'Nelle figure simili si moltiplica, non si addiziona. Trova prima il rapporto di similitudine da due lati corrispondenti.',
    'geo.similar.feedback.wrong-pair':
      'Hai abbinato i lati secondo la loro posizione nel disegno. I lati corrispondenti stanno di fronte ad angoli uguali: {s} va con {t}.',
    'geo.similar.lesson.ratios':
      'Due figure sono simili se una è un ingrandimento o un rimpicciolimento dell’altra. Nei rettangoli confronti lato corto : lato lungo. 4 cm × 6 cm e 6 cm × 9 cm sono simili: {eq1} e {eq2}. 6 cm × 8 cm non lo è: {eq3}.',
    'geo.similar.lesson.ratios.spoken':
      'Due figure sono simili se una è un ingrandimento o un rimpicciolimento dell’altra. Nei rettangoli confronti lato corto diviso lato lungo. 4 per 6 e 6 per 9 centimetri sono simili: {eq1} e {eq2}. 6 per 8 centimetri non lo è: {eq3}.',
    'geo.similar.lesson.match':
      'Nei triangoli simili gli angoli corrispondenti sono uguali. I lati corrispondenti stanno di fronte ad angoli uguali. Se un triangolo è ruotato o ribaltato, guarda gli angoli, non la posizione.',
    'geo.similarity.summary.h-enlarge': 'Ingrandire e rimpicciolire',
    'geo.similarity.summary.enlarge-rule':
      'Ogni lunghezza viene moltiplicata per lo stesso rapporto di similitudine k. Con k maggiore di 1 si ingrandisce, con k minore di 1 si rimpicciolisce. Il rapporto lo trovi così: k = immagine : originale.',
    'geo.similarity.summary.enlarge-rule.spoken':
      'Ogni lunghezza viene moltiplicata per lo stesso rapporto di similitudine k. Con k maggiore di 1 si ingrandisce, con k minore di 1 si rimpicciolisce. Il rapporto lo trovi così: immagine diviso originale.',
    'geo.similarity.summary.enlarge-table':
      'Un rettangolo di 4 cm × 6 cm, ingrandito con k = {k}: 10 cm × 15 cm.',
    'geo.similarity.summary.enlarge-table.spoken':
      'Un rettangolo di 4 per 6 centimetri, ingrandito con k = {k}: 10 per 15 centimetri.',
    'geo.similarity.summary.photo':
      'Per, non più: chi aggiunge la stessa quantità a entrambi i lati cambia la forma (a destra).',
    'geo.similarity.summary.h-angles-areas': 'Angoli e aree',
    'geo.similarity.summary.angles': 'Gli angoli restano uguali, la forma non cambia.',
    'geo.similarity.summary.area-rule': 'Le aree vengono moltiplicate per k per k.',
    'geo.similarity.summary.area-picture':
      'Con il rapporto 3 l’originale sta 9 volte nell’immagine.',
    'geo.similarity.summary.h-similar': 'Figure simili',
    'geo.similarity.summary.similar-rule':
      'Due figure sono simili se una è un ingrandimento o un rimpicciolimento dell’altra, anche ruotata o ribaltata. Gli angoli sono uguali e i lati hanno lo stesso rapporto: {eq}.',
    'geo.similarity.word.similar': 'simile',
    'geo.similarity.word.similar.meaning': 'Stessa forma, ma forse un’altra grandezza.',
    'geo.similarity.word.factor': 'rapporto di similitudine',
    'geo.similarity.word.factor.meaning': 'Il numero k per cui si moltiplica ogni lunghezza.',
    'geo.similarity.word.enlargement': 'ingrandimento',
    'geo.similarity.word.enlargement.meaning':
      'Tutte le lunghezze vengono moltiplicate per un k maggiore di 1.',
    'geo.similarity.word.reduction': 'riduzione',
    'geo.similarity.word.reduction.meaning':
      'Tutte le lunghezze vengono moltiplicate per un k minore di 1.',
    'geo.similarity.word.corresponding': 'lati corrispondenti',
    'geo.similarity.word.corresponding.meaning':
      'Lati che vanno insieme. Stanno di fronte ad angoli uguali.',
    'geo.similarity.word.ratio': 'rapporto',
    'geo.similarity.word.ratio.meaning':
      'Un confronto con la divisione, per esempio lato corto : lato lungo.',
    'geo.similarity.word.ratio.meaning.spoken':
      'Un confronto con la divisione, per esempio lato corto diviso lato lungo.',
    'geo.similarity.use.photo.who': 'Nella vita di tutti i giorni',
    'geo.similarity.use.photo':
      'Un allievo fa stampare una foto di 10 cm × 15 cm nel formato 13 cm × 18 cm. Vale {eq}, ma {f} non si può semplificare. I formati non sono simili: si taglia una striscia, oppure resta un bordo bianco.',
    'geo.similarity.use.photo.spoken':
      'Un allievo fa stampare una foto di 10 per 15 centimetri nel formato 13 per 18 centimetri. Vale {eq}, ma {f} non si può semplificare. I formati non sono simili: si taglia una striscia, oppure resta un bordo bianco.',
    'geo.similarity.use.cake.who': 'Cuocere a casa',
    'geo.similarity.use.cake':
      'Una ricetta è per una tortiera rotonda di 20 cm di diametro. La nuova tortiera misura 30 cm, quindi k = {k}. L’area cresce di k per k = {k2}: serve un po’ più del doppio dell’impasto.',
    'geo.similarity.use.cake.slider': 'Diametro della nuova tortiera (cm)',
    'geo.similarity.use.cake.k': 'Rapporto di similitudine k',
    'geo.similarity.use.cake.dough': 'Quante volte la ricetta',
    'geo.similarity.use.poster.who': 'Poligrafa AFC',
    'geo.similarity.use.poster':
      'Ingrandisce un layout da A4 ({w} cm × {h} cm) ad A3 ({h} cm × {H} cm). Il rapporto di similitudine è circa {k}, l’area raddoppia. Poiché A4 e A3 sono simili, il layout ci sta senza essere deformato.',
    'geo.similarity.use.poster.spoken':
      'Ingrandisce un layout da A4 ({w} per {h} centimetri) ad A3 ({h} per {H} centimetri). Il rapporto di similitudine è circa {k}, l’area raddoppia. Poiché A4 e A3 sono simili, il layout ci sta senza essere deformato.',
    'geo.similarity.use.plan.who': 'Disegnatrice AFC, indirizzo architettura',
    'geo.similarity.use.plan':
      'Disegna una pianta in scala 1:50 e un dettaglio in scala 1:10. Un muro di 4 m nella pianta è lungo 8 cm, nel dettaglio 40 cm. Entrambi i disegni sono riduzioni del muro vero.',
    'geo.similarity.use.plan.slider': 'Lunghezza del muro (m)',
    'geo.similarity.use.plan.l50': 'Nella pianta 1:50',
    'geo.similarity.use.plan.l10': 'Nel dettaglio 1:10',
  },
  en: {
    'geo.similarity.unit.cm': 'cm',
    'geo.similarity.unit.m': 'm',
    'geo.similarity.unit.cm2': 'cm²',
    'geo.similarity.unit.deg': '°',
    'geo.similarity.original': 'Original',
    'geo.similarity.image': 'Image',
    'geo.enlarge.prompt.grid':
      'The figure on the left is enlarged by the factor {k}. How long is the side with the question mark?',
    'geo.enlarge.prompt.reduce':
      'The rectangle on the left is reduced by the factor {k}. How long is the side with the question mark?',
    'geo.enlarge.prompt.factor':
      'A line is {a} cm long in the original and {b} cm in the image. What is the scale factor k?',
    'geo.enlarge.prompt.angle':
      'The triangle is enlarged by the factor {k}. The marked angle is {alpha}° in the original. How big is it in the image?',
    'geo.enlarge.prompt.angle.spoken':
      'The triangle is enlarged by the factor {k}. The marked angle is {alpha} degrees in the original. How big is it in the image?',
    'geo.enlarge.prompt.area':
      'A figure has an area of {A} cm². It is {dir, select, up {enlarged} other {reduced}} by the factor {k}. What is the area of the image?',
    'geo.enlarge.prompt.area.spoken':
      'A figure has an area of {A} square centimetres. It is {dir, select, up {enlarged} other {reduced}} by the factor {k}. What is the area of the image?',
    'geo.enlarge.prompt.choose': 'Which figure is an enlargement of the original?',
    'geo.enlarge.step.times':
      'Enlarging by the factor {k} means: every length is multiplied by {k}.',
    'geo.enlarge.step.side': 'The side you need: {eq}. It is {r} cm long.',
    'geo.enlarge.step.check': 'This fits the side given in the picture: {eq}.',
    'geo.enlarge.step.reduce':
      'The factor {k} means: every length is divided by {n}. The image gets smaller.',
    'geo.enlarge.step.factor-rule': 'The scale factor is k = image : original.',
    'geo.enlarge.step.factor-rule.spoken':
      'The scale factor is the length in the image divided by the length in the original.',
    'geo.enlarge.step.factor': 'Work it out: {eq}.',
    'geo.enlarge.step.factor-check':
      '{dir, select, up {k = {k} is greater than 1: the figure gets bigger.} other {k = {k} is less than 1: the figure gets smaller.}}',
    'geo.enlarge.step.angle':
      'Enlarging does not change the shape. So all angles stay the same size.',
    'geo.enlarge.step.angle-result': 'The angle in the image is also {alpha}°.',
    'geo.enlarge.step.angle-result.spoken': 'The angle in the image is also {alpha} degrees.',
    'geo.enlarge.step.area-k2':
      'Length and width are both multiplied by {k}. So the area is multiplied by {eq}.',
    'geo.enlarge.step.area': 'Area of the image: {eq}. That is {r} cm².',
    'geo.enlarge.step.area.spoken': 'Area of the image: {eq}. That is {r} square centimetres.',
    'geo.enlarge.step.choose-rule':
      'In an enlargement, all sides are multiplied by the same factor.',
    'geo.enlarge.step.choose-right':
      'The original is {a} by {b} squares. Figure {L} is {a2} by {b2} squares: both sides are twice as long. {L} is the enlargement.',
    'geo.enlarge.step.choose-added':
      'In figure {L} ({a2} by {b2} squares), {s, plural, one {# square was} other {# squares were}} added to both sides. That is not an enlargement: the shape changes.',
    'geo.enlarge.hint.times': 'When you enlarge, every length is multiplied by the same factor.',
    'geo.enlarge.hint.side': 'Work out {x} cm times {k}.',
    'geo.enlarge.hint.shorter': 'When you reduce, every side gets shorter.',
    'geo.enlarge.hint.divide': 'Work out {x} cm divided by {n}.',
    'geo.enlarge.hint.factor':
      'Which number do you multiply the length in the original by to get the length in the image?',
    'geo.enlarge.hint.factor-calc': 'Work out {b} : {a}.',
    'geo.enlarge.hint.factor-calc.spoken': 'Work out {b} divided by {a}.',
    'geo.enlarge.hint.shape': 'When you enlarge, the shape stays the same.',
    'geo.enlarge.hint.angle': 'Does an angle get bigger when you draw the triangle bigger?',
    'geo.enlarge.hint.area':
      'Think of copies: how many times does {dir, select, up {the original fit into the image} other {the image fit into the original}}?',
    'geo.enlarge.hint.area-k2': 'The area is multiplied by {k} times {k}.',
    'geo.enlarge.hint.choose':
      'The original is {a} by {b} squares. Look for the figure where both sides are twice as long.',
    'geo.enlarge.feedback.added':
      'Enlarging means multiplying, not adding. If you add the same amount to every side, the shape changes. Find the factor first.',
    'geo.enlarge.feedback.added-choice':
      'In this figure, the same amount was added to both sides. That changes the shape, so it is not an enlargement. Both sides must be multiplied by the same number.',
    'geo.enlarge.feedback.reduce-multiplied':
      'When you reduce, every side gets shorter. The factor {k} means: divide by {n}.',
    'geo.enlarge.feedback.factor-inverted':
      'You worked out original divided by image. The scale factor is image : original. Check: if the figure gets bigger, k is greater than 1.',
    'geo.enlarge.feedback.factor-inverted.spoken':
      'You worked out original divided by image. The scale factor is image divided by original. Check: if the figure gets bigger, k is greater than 1.',
    'geo.enlarge.feedback.angle-scaled':
      'Angles are not multiplied by the factor. The shape stays the same, so the angles stay the same size too.',
    'geo.enlarge.feedback.area-k':
      'The area is not multiplied by {k} but by {k} times {k}: length and width are both multiplied by {k}. {dir, select, up {Count how many times the original fits into the image.} other {Count how many times the image fits into the original.}}',
    'geo.enlarge.lesson.times':
      'Enlarging means: every length is multiplied by the same factor k. 4 cm becomes 10 cm, so k = {eq}. Then 6 cm becomes {eq2} cm.',
    'geo.enlarge.lesson.reduce':
      'If k is less than 1, the figure gets smaller. With the factor {k}, every length becomes half as long.',
    'geo.enlarge.lesson.photo':
      'A photo is printed bigger. Width and height grow by the same factor: 2 cm × 3 cm becomes 4 cm × 6 cm. If you add 2 cm to both sides, you get 4 cm × 5 cm: the picture is squashed.',
    'geo.enlarge.lesson.photo.spoken':
      'A photo is printed bigger. Width and height grow by the same factor: 2 by 3 centimetres becomes 4 by 6 centimetres. If you add 2 centimetres to both sides, you get 4 by 5 centimetres: the picture is squashed.',
    'geo.enlarge.lesson.photo-check':
      'How to check: in each figure, divide the short side by the long side. 2 : 3 and 4 : 6 are equal, 4 : 5 is different.',
    'geo.enlarge.lesson.photo-check.spoken':
      'How to check: in each figure, divide the short side by the long side. 2 to 3 and 4 to 6 are equal, 4 to 5 is different.',
    'geo.enlarge.lesson.area':
      'Enlarge a square by the factor 3. The big square holds 3 rows of 3 small squares: 9 copies, not 3. Areas are multiplied by k times k.',
    'geo.enlarge.lesson.angles':
      'Angles stay the same size when you enlarge or reduce. That is why the figure keeps its shape.',
    'geo.similar.prompt.decide':
      'One rectangle is {a} cm × {b} cm, another is {c} cm × {d} cm. Are the two rectangles similar?',
    'geo.similar.prompt.decide.spoken':
      'One rectangle is {a} by {b} centimetres, another is {c} by {d} centimetres. Are the two rectangles similar?',
    'geo.similar.option.similar': 'Yes, similar',
    'geo.similar.option.not': 'No, not similar',
    'geo.similar.prompt.ratio':
      'A rectangle is {a} cm × {b} cm. Write the ratio short side : long side as a fully reduced fraction.',
    'geo.similar.prompt.ratio.spoken':
      'A rectangle is {a} by {b} centimetres. Write the ratio short side to long side as a fully reduced fraction.',
    'geo.similar.prompt.triangle':
      'The two triangles are similar{how, select, mirror {; the second one is mirrored} turn {; the second one is turned} other {}}. Angles marked the same are equal. How long is the side with the question mark?',
    'geo.similar.prompt.shadow':
      'A stick {s} m tall casts a shadow of {sh} m. At the same time, a tree casts a shadow of {S} m. How tall is the tree?',
    'geo.similar.prompt.rays':
      'Two rays start at Z. The lines AB and A′B′ are parallel. How long is A′B′?',
    'geo.similar.prompt.rays.spoken':
      'Two rays start at Z. The lines A B and A prime B prime are parallel. How long is A prime B prime?',
    'geo.similar.step.ratio-rule': 'In both rectangles, compare the ratio short side : long side.',
    'geo.similar.step.ratio-rule.spoken':
      'In both rectangles, compare the ratio short side to long side.',
    'geo.similar.step.ratio': '{a} : {b} as a fraction: {eq}',
    'geo.similar.step.ratio.spoken': '{a} to {b} as a fraction: {eq}',
    'geo.similar.step.similar':
      'The ratios are equal: the rectangles are similar. Every side was multiplied by {k}.',
    'geo.similar.step.not-similar':
      'The ratios are different: the rectangles are not similar. It is not enough for one side to fit.',
    'geo.similar.step.ratio-write': 'Short side : long side = {eq}',
    'geo.similar.step.ratio-write.spoken': 'Short side to long side: {eq}',
    'geo.similar.step.ratio-reduce': 'Reduce by {g}: {eq}',
    'geo.similar.step.ratio-similar':
      'Every rectangle with the ratio {f} is similar to it, for example {c} cm × {d} cm.',
    'geo.similar.step.ratio-similar.spoken':
      'Every rectangle with the ratio {f} is similar to it, for example {c} by {d} centimetres.',
    'geo.similar.step.match':
      'Corresponding sides lie opposite equal angles{how, select, same {} other {, not necessarily in the same place}}: {s1} goes with {t1}, {s2} goes with {t2}.',
    'geo.similar.step.factor': 'Scale factor: {eq}',
    'geo.similar.step.side': '{side}: {eq} cm',
    'geo.similar.step.shadow':
      'The rays of the sun are parallel. The stick and its shadow form a triangle that is similar to the triangle of the tree and its shadow.',
    'geo.similar.step.tree': 'Height of the tree: {eq} m',
    'geo.similar.step.rays':
      'Because AB and A′B′ are parallel, the triangles ZAB and ZA′B′ are similar.',
    'geo.similar.step.rays.spoken':
      'Because A B and A prime B prime are parallel, the triangles Z A B and Z A prime B prime are similar.',
    'geo.similar.step.rays-total': 'ZA′ = {eq} cm',
    'geo.similar.step.rays-total.spoken': 'Z A prime: {eq} centimetres',
    'geo.similar.hint.both': 'In similar rectangles, both sides are multiplied by the same factor.',
    'geo.similar.hint.ratio':
      'In each rectangle, divide the short side by the long side and compare.',
    'geo.similar.hint.ratio-write':
      'The short side goes in the numerator, the long side in the denominator.',
    'geo.similar.hint.reduce': 'Reduce until only 1 divides both numerator and denominator.',
    'geo.similar.hint.match': 'Look for the sides that lie opposite equal angles.',
    'geo.similar.hint.factor': 'Find the scale factor from {s1} and {t1}.',
    'geo.similar.hint.shadow':
      'The stick with its shadow and the tree with its shadow form similar triangles.',
    'geo.similar.hint.shadow-factor':
      'How many times as long as the stick’s shadow is the tree’s shadow?',
    'geo.similar.hint.rays': 'The triangles ZAB and ZA′B′ are similar.',
    'geo.similar.hint.rays.spoken': 'The triangles Z A B and Z A prime B prime are similar.',
    'geo.similar.hint.rays-total': 'First work out ZA′ = ZA + AA′.',
    'geo.similar.hint.rays-total.spoken': 'First work out Z A prime, that is Z A plus A A prime.',
    'geo.similar.feedback.one-ratio':
      'It is not enough for one side to fit. In similar rectangles, both sides are multiplied by the same factor. Compare short side : long side in both.',
    'geo.similar.feedback.one-ratio.spoken':
      'It is not enough for one side to fit. In similar rectangles, both sides are multiplied by the same factor. Compare short side to long side in both.',
    'geo.similar.feedback.added':
      'In similar figures you multiply, you do not add. First find the scale factor from two corresponding sides.',
    'geo.similar.feedback.wrong-pair':
      'You matched the sides by where they lie in the picture. Corresponding sides lie opposite equal angles: {s} goes with {t}.',
    'geo.similar.lesson.ratios':
      'Two figures are similar if one is an enlargement or a reduction of the other. For rectangles, compare short side : long side. 4 cm × 6 cm and 6 cm × 9 cm are similar: {eq1} and {eq2}. 6 cm × 8 cm is not: {eq3}.',
    'geo.similar.lesson.ratios.spoken':
      'Two figures are similar if one is an enlargement or a reduction of the other. For rectangles, compare short side to long side. 4 by 6 and 6 by 9 centimetres are similar: {eq1} and {eq2}. 6 by 8 centimetres is not: {eq3}.',
    'geo.similar.lesson.match':
      'In similar triangles, corresponding angles are equal. Corresponding sides lie opposite equal angles. If a triangle is turned or mirrored, look at the angles, not at where the sides lie.',
    'geo.similarity.summary.h-enlarge': 'Enlarging and reducing',
    'geo.similarity.summary.enlarge-rule':
      'Every length is multiplied by the same scale factor k. k greater than 1 enlarges, k less than 1 reduces. You find the factor like this: k = image : original.',
    'geo.similarity.summary.enlarge-rule.spoken':
      'Every length is multiplied by the same scale factor k. k greater than 1 enlarges, k less than 1 reduces. You find the factor like this: image divided by original.',
    'geo.similarity.summary.enlarge-table':
      'A rectangle of 4 cm × 6 cm, enlarged with k = {k}: 10 cm × 15 cm.',
    'geo.similarity.summary.enlarge-table.spoken':
      'A rectangle of 4 by 6 centimetres, enlarged with k = {k}: 10 by 15 centimetres.',
    'geo.similarity.summary.photo':
      'Times, not plus: adding the same amount to both sides changes the shape (right).',
    'geo.similarity.summary.h-angles-areas': 'Angles and areas',
    'geo.similarity.summary.angles': 'Angles stay the same size; the shape does not change.',
    'geo.similarity.summary.area-rule': 'Areas are multiplied by k times k.',
    'geo.similarity.summary.area-picture':
      'With the factor 3, the original fits into the image 9 times.',
    'geo.similarity.summary.h-similar': 'Similar figures',
    'geo.similarity.summary.similar-rule':
      'Two figures are similar if one is an enlargement or a reduction of the other, also turned or mirrored. The angles are equal, and the sides have the same ratio: {eq}.',
    'geo.similarity.word.similar': 'similar',
    'geo.similarity.word.similar.meaning': 'The same shape, but maybe a different size.',
    'geo.similarity.word.factor': 'scale factor',
    'geo.similarity.word.factor.meaning': 'The number k that every length is multiplied by.',
    'geo.similarity.word.enlargement': 'enlargement',
    'geo.similarity.word.enlargement.meaning': 'All lengths are multiplied by a k greater than 1.',
    'geo.similarity.word.reduction': 'reduction',
    'geo.similarity.word.reduction.meaning': 'All lengths are multiplied by a k less than 1.',
    'geo.similarity.word.corresponding': 'corresponding sides',
    'geo.similarity.word.corresponding.meaning':
      'Sides that belong together. They lie opposite equal angles.',
    'geo.similarity.word.ratio': 'ratio',
    'geo.similarity.word.ratio.meaning':
      'A comparison by dividing, for example short side : long side.',
    'geo.similarity.word.ratio.meaning.spoken':
      'A comparison by dividing, for example short side to long side.',
    'geo.similarity.use.photo.who': 'In everyday life',
    'geo.similarity.use.photo':
      'A student has a 10 cm × 15 cm photo printed in the 13 cm × 18 cm format. {eq}, but {f} cannot be reduced. The formats are not similar: a strip is cut off, or a white border remains.',
    'geo.similarity.use.photo.spoken':
      'A student has a 10 by 15 centimetre photo printed in the 13 by 18 centimetre format. {eq}, but {f} cannot be reduced. The formats are not similar: a strip is cut off, or a white border remains.',
    'geo.similarity.use.cake.who': 'Baking at home',
    'geo.similarity.use.cake':
      'A recipe is for a round tin 20 cm across. The new tin is 30 cm across, so k = {k}. The area grows by k times k = {k2}: you need a bit more than twice the dough.',
    'geo.similarity.use.cake.slider': 'Diameter of the new tin (cm)',
    'geo.similarity.use.cake.k': 'Scale factor k',
    'geo.similarity.use.cake.dough': 'Times the recipe',
    'geo.similarity.use.poster.who': 'Polygrafin EFZ (print media designer)',
    'geo.similarity.use.poster':
      'She enlarges a layout from A4 ({w} cm × {h} cm) to A3 ({h} cm × {H} cm). The scale factor is about {k}, and the area doubles. Because A4 and A3 are similar, the layout fits without being distorted.',
    'geo.similarity.use.poster.spoken':
      'She enlarges a layout from A4 ({w} by {h} centimetres) to A3 ({h} by {H} centimetres). The scale factor is about {k}, and the area doubles. Because A4 and A3 are similar, the layout fits without being distorted.',
    'geo.similarity.use.plan.who': 'Zeichnerin EFZ, architecture (draughtswoman)',
    'geo.similarity.use.plan':
      'She draws a floor plan at the scale 1:50 and a detail at 1:10. A wall of 4 m is 8 cm long on the floor plan and 40 cm on the detail. Both drawings are reductions of the real wall.',
    'geo.similarity.use.plan.slider': 'Length of the wall (m)',
    'geo.similarity.use.plan.l50': 'On the plan 1:50',
    'geo.similarity.use.plan.l10': 'On the detail 1:10',
  },
  rm: {
    'geo.similarity.unit.cm': 'cm',
    'geo.similarity.unit.m': 'm',
    'geo.similarity.unit.cm2': 'cm²',
    'geo.similarity.unit.deg': '°',
    'geo.similarity.original': 'Original',
    'geo.similarity.image': 'Maletg',
    'geo.enlarge.prompt.grid':
      'La figura a sanestra vegn engrondida cun il factur {k}. Quant lunga daventa la vart cun il segn da dumonda?',
    'geo.enlarge.prompt.reduce':
      'Il rectangel a sanestra vegn empitschnì cun il factur {k}. Quant lunga daventa la vart cun il segn da dumonda?',
    'geo.enlarge.prompt.factor':
      'Ina distanza è {a} cm lunga en l’original ed {b} cm en il maletg. Quant grond è il factur d’engrondiment k?',
    'geo.enlarge.prompt.angle':
      'Il triangel vegn engrondì cun il factur {k}. L’angul marcà è {alpha}° en l’original. Quant grond è el en il maletg?',
    'geo.enlarge.prompt.angle.spoken':
      'Il triangel vegn engrondì cun il factur {k}. L’angul marcà è {alpha} grads en l’original. Quant grond è el en il maletg?',
    'geo.enlarge.prompt.area':
      'Ina figura ha ina surfatscha da {A} cm². Ella vegn {dir, select, up {engrondida} other {empitschnida}} cun il factur {k}. Quant gronda è la surfatscha dal maletg?',
    'geo.enlarge.prompt.area.spoken':
      'Ina figura ha ina surfatscha da {A} centimeters quadrat. Ella vegn {dir, select, up {engrondida} other {empitschnida}} cun il factur {k}. Quant gronda è la surfatscha dal maletg?',
    'geo.enlarge.prompt.choose': 'Tge figura è in engrondiment da l’original?',
    'geo.enlarge.step.times':
      'Engrondir cun il factur {k} vul dir: Mintga lunghezza vegn multiplitgada cun {k}.',
    'geo.enlarge.step.side': 'La vart tschertgada: {eq}. Ella è {r} cm lunga.',
    'geo.enlarge.step.check': 'Quai correspunda a la vart dada en il maletg: {eq}.',
    'geo.enlarge.step.reduce':
      'Il factur {k} vul dir: Mintga lunghezza vegn dividida tras {n}. Il maletg daventa pli pitschen.',
    'geo.enlarge.step.factor-rule': 'Il factur d’engrondiment è k = maletg : original.',
    'geo.enlarge.step.factor-rule.spoken':
      'Il factur d’engrondiment è la lunghezza en il maletg dividida tras la lunghezza en l’original.',
    'geo.enlarge.step.factor': 'Quinta: {eq}.',
    'geo.enlarge.step.factor-check':
      '{dir, select, up {k = {k} è pli grond che 1: La figura vegn engrondida.} other {k = {k} è pli pitschen che 1: La figura vegn empitschnida.}}',
    'geo.enlarge.step.angle':
      'Cun engrondir na sa mida la furma betg. Perquai restan tut ils anguls tuttina gronds.',
    'geo.enlarge.step.angle-result': 'L’angul en il maletg è era {alpha}°.',
    'geo.enlarge.step.angle-result.spoken': 'L’angul en il maletg è era {alpha} grads.',
    'geo.enlarge.step.area-k2':
      'Lunghezza e ladezza vegnan omaduas multiplitgadas cun {k}. Perquai vegn la surfatscha multiplitgada cun {eq}.',
    'geo.enlarge.step.area': 'Surfatscha dal maletg: {eq}. Quai èn {r} cm².',
    'geo.enlarge.step.area.spoken': 'Surfatscha dal maletg: {eq}. Quai èn {r} centimeters quadrat.',
    'geo.enlarge.step.choose-rule':
      'Tar in engrondiment vegnan tut las varts multiplitgadas cun il medem factur.',
    'geo.enlarge.step.choose-right':
      'L’original è {a} giada {b} quadrins. La figura {L} è {a2} giada {b2} quadrins: Omaduas varts èn dubel uschè lungas. {L} è l’engrondiment.',
    'geo.enlarge.step.choose-added':
      'Tar la figura {L} ({a2} giada {b2} quadrins) {s, plural, one {è vegnì agiuntà # quadrin} other {èn vegnids agiuntads # quadrins}} a omaduas varts. Quai n’è nagin engrondiment: La furma sa mida.',
    'geo.enlarge.hint.times':
      'Cun engrondir vegn mintga lunghezza multiplitgada cun il medem factur.',
    'geo.enlarge.hint.side': 'Quinta {x} cm giada {k}.',
    'geo.enlarge.hint.shorter': 'Cun empitschnir daventa mintga vart pli curta.',
    'geo.enlarge.hint.divide': 'Quinta {x} cm tras {n}.',
    'geo.enlarge.hint.factor':
      'Cun tge dumber stos ti multiplitgar la lunghezza en l’original per survegnir la lunghezza en il maletg?',
    'geo.enlarge.hint.factor-calc': 'Quinta {b} : {a}.',
    'geo.enlarge.hint.factor-calc.spoken': 'Quinta {b} tras {a}.',
    'geo.enlarge.hint.shape': 'Cun engrondir resta la furma tuttina.',
    'geo.enlarge.hint.angle':
      'Daventa in angul pli grond, sche ti dissegnas il triangel pli grond?',
    'geo.enlarge.hint.area':
      'Pensa a copias: Quantas giadas va {dir, select, up {l’original en il maletg} other {il maletg en l’original}}?',
    'geo.enlarge.hint.area-k2': 'La surfatscha vegn multiplitgada cun {k} giada {k}.',
    'geo.enlarge.hint.choose':
      'L’original è {a} giada {b} quadrins. Tschertga la figura, nua che omaduas varts èn dubel uschè lungas.',
    'geo.enlarge.feedback.added':
      'Cun engrondir vegn multiplitgà, betg addà. Sche ti dumbras latiers tar mintga vart tuttina bler, sa mida la furma. Tschertga l’emprim il factur.',
    'geo.enlarge.feedback.added-choice':
      'Tar questa figura è vegnì agiuntà tuttina bler a omaduas varts. Uschia sa mida la furma: Quai n’è nagin engrondiment. Omaduas varts ston vegnir multiplitgadas cun il medem dumber.',
    'geo.enlarge.feedback.reduce-multiplied':
      'Cun empitschnir daventa mintga vart pli curta. Il factur {k} vul dir: divider tras {n}.',
    'geo.enlarge.feedback.factor-inverted':
      'Ti has quintà original tras maletg. Il factur d’engrondiment è maletg : original. Controllescha: Sche la figura daventa pli gronda, è k pli grond che 1.',
    'geo.enlarge.feedback.factor-inverted.spoken':
      'Ti has quintà original tras maletg. Il factur d’engrondiment è maletg tras original. Controllescha: Sche la figura daventa pli gronda, è k pli grond che 1.',
    'geo.enlarge.feedback.angle-scaled':
      'Ils anguls na vegnan betg multiplitgads cun il factur. La furma resta tuttina, pia restan era ils anguls tuttina gronds.',
    'geo.enlarge.feedback.area-k':
      'La surfatscha na vegn betg multiplitgada cun {k}, mabain cun {k} giada {k}: Lunghezza e ladezza vegnan omaduas multiplitgadas cun {k}. {dir, select, up {Dumbra quantas giadas che l’original va en il maletg.} other {Dumbra quantas giadas ch’il maletg va en l’original.}}',
    'geo.enlarge.lesson.times':
      'Engrondir vul dir: Mintga lunghezza vegn multiplitgada cun il medem factur k. Da 4 cm vegnan 10 cm, pia è k = {eq}. Lura vegnan da 6 cm {eq2} cm.',
    'geo.enlarge.lesson.reduce':
      'Sche k è pli pitschen che 1, daventa la figura pli pitschna. Cun il factur {k} daventa mintga lunghezza mez uschè lunga.',
    'geo.enlarge.lesson.photo':
      'Ina fotografia vegn stampada pli gronda. Ladezza ed autezza creschan cun il medem factur: Da 2 cm × 3 cm vegnan 4 cm × 6 cm. Sche ti dumbras latiers 2 cm a omaduas varts, resultan 4 cm × 5 cm: Il maletg è dischfurmà.',
    'geo.enlarge.lesson.photo.spoken':
      'Ina fotografia vegn stampada pli gronda. Ladezza ed autezza creschan cun il medem factur: Da 2 giada 3 centimeters vegnan 4 giada 6 centimeters. Sche ti dumbras latiers 2 centimeters a omaduas varts, resultan 4 giada 5 centimeters: Il maletg è dischfurmà.',
    'geo.enlarge.lesson.photo-check':
      'Uschia controlleschas ti: Divida en mintga figura la vart curta tras la lunga. 2 : 3 e 4 : 6 èn tuttina, 4 : 5 è auter.',
    'geo.enlarge.lesson.photo-check.spoken':
      'Uschia controlleschas ti: Divida en mintga figura la vart curta tras la lunga. 2 tras 3 e 4 tras 6 èn tuttina, 4 tras 5 è auter.',
    'geo.enlarge.lesson.area':
      'Engrondescha in quadrat cun il factur 3. En il quadrat grond han 3 lingias cun mintgamai 3 pitschens quadrats plazza: 9 copias, betg 3. Surfatschas vegnan multiplitgadas cun k giada k.',
    'geo.enlarge.lesson.angles':
      'Anguls restan tuttina gronds cun engrondir ed empitschnir. Perquai mantegna la figura sia furma.',
    'geo.similar.prompt.decide':
      'In rectangel è {a} cm × {b} cm grond, in auter {c} cm × {d} cm. Èn ils dus rectangels sumegliants?',
    'geo.similar.prompt.decide.spoken':
      'In rectangel è {a} giada {b} centimeters grond, in auter {c} giada {d} centimeters. Èn ils dus rectangels sumegliants?',
    'geo.similar.option.similar': 'Gea, sumegliants',
    'geo.similar.option.not': 'Na, betg sumegliants',
    'geo.similar.prompt.ratio':
      'In rectangel è {a} cm × {b} cm grond. Scriva la proporziun vart curta : vart lunga sco fracziun dal tut scursanida.',
    'geo.similar.prompt.ratio.spoken':
      'In rectangel è {a} giada {b} centimeters grond. Scriva la proporziun vart curta tras vart lunga sco fracziun dal tut scursanida.',
    'geo.similar.prompt.triangle':
      'Ils dus triangels èn sumegliants{how, select, mirror {, il segund è reflectà} turn {, il segund è volvì} other {}}. Anguls marcads tuttina èn tuttina gronds. Quant lunga è la vart cun il segn da dumonda?',
    'geo.similar.prompt.shadow':
      'In bastun da {s} m autezza fa ina sumbriva da {sh} m. A medem temp fa ina planta ina sumbriva da {S} m. Quant auta è la planta?',
    'geo.similar.prompt.rays':
      'Dus radis partan da Z. Las distanzas AB ed A′B′ èn parallelas. Quant lunga è A′B′?',
    'geo.similar.prompt.rays.spoken':
      'Dus radis partan da Z. Las distanzas A B ed A prim B prim èn parallelas. Quant lunga è A prim B prim?',
    'geo.similar.step.ratio-rule':
      'Cumpareglia en omadus rectangels la proporziun vart curta : vart lunga.',
    'geo.similar.step.ratio-rule.spoken':
      'Cumpareglia en omadus rectangels la proporziun vart curta tras vart lunga.',
    'geo.similar.step.ratio': '{a} : {b} sco fracziun: {eq}',
    'geo.similar.step.ratio.spoken': '{a} tras {b} sco fracziun: {eq}',
    'geo.similar.step.similar':
      'Las proporziuns èn tuttina: Ils rectangels èn sumegliants. Mintga vart è vegnida multiplitgada cun {k}.',
    'geo.similar.step.not-similar':
      'Las proporziuns èn differentas: Ils rectangels n’èn betg sumegliants. I na basta betg, sche mo ina vart correspunda.',
    'geo.similar.step.ratio-write': 'Vart curta : vart lunga = {eq}',
    'geo.similar.step.ratio-write.spoken': 'Vart curta tras vart lunga: {eq}',
    'geo.similar.step.ratio-reduce': 'Scursanescha cun {g}: {eq}',
    'geo.similar.step.ratio-similar':
      'Mintga rectangel cun la proporziun {f} è sumegliant a quel, per exempel {c} cm × {d} cm.',
    'geo.similar.step.ratio-similar.spoken':
      'Mintga rectangel cun la proporziun {f} è sumegliant a quel, per exempel {c} giada {d} centimeters.',
    'geo.similar.step.match':
      'Varts correspundentas èn visavi d’anguls tuttina gronds{how, select, same {} other {, betg per forza al medem lieu}}: {s1} tutga tar {t1}, {s2} tutga tar {t2}.',
    'geo.similar.step.factor': 'Factur d’engrondiment: {eq}',
    'geo.similar.step.side': '{side}: {eq} cm',
    'geo.similar.step.shadow':
      'Ils radis dal sulegl èn parallels. Bastun e sumbriva furman in triangel ch’è sumegliant al triangel da planta e sumbriva.',
    'geo.similar.step.tree': 'Autezza da la planta: {eq} m',
    'geo.similar.step.rays':
      'Perquai che AB ed A′B′ èn parallelas, èn ils triangels ZAB e ZA′B′ sumegliants.',
    'geo.similar.step.rays.spoken':
      'Perquai che A B ed A prim B prim èn parallelas, èn ils triangels Z A B e Z A prim B prim sumegliants.',
    'geo.similar.step.rays-total': 'ZA′ = {eq} cm',
    'geo.similar.step.rays-total.spoken': 'Z A prim: {eq} centimeters',
    'geo.similar.hint.both':
      'Tar rectangels sumegliants vegnan omaduas varts multiplitgadas cun il medem factur.',
    'geo.similar.hint.ratio':
      'Divida en mintga rectangel la vart curta tras la lunga e cumpareglia.',
    'geo.similar.hint.ratio-write':
      'La vart curta va en il dumbratur, la vart lunga en il numnader.',
    'geo.similar.hint.reduce': 'Scursanescha, fin che mo 1 divida dumbratur e numnader.',
    'geo.similar.hint.match': 'Tschertga las varts ch’èn visavi d’anguls tuttina gronds.',
    'geo.similar.hint.factor': 'Tschertga il factur d’engrondiment da {s1} e {t1}.',
    'geo.similar.hint.shadow':
      'Bastun cun sumbriva e planta cun sumbriva furman triangels sumegliants.',
    'geo.similar.hint.shadow-factor':
      'Quantas giadas va la sumbriva dal bastun en la sumbriva da la planta?',
    'geo.similar.hint.rays': 'Ils triangels ZAB e ZA′B′ èn sumegliants.',
    'geo.similar.hint.rays.spoken': 'Ils triangels Z A B e Z A prim B prim èn sumegliants.',
    'geo.similar.hint.rays-total': 'Quinta l’emprim ZA′ = ZA + AA′.',
    'geo.similar.hint.rays-total.spoken': 'Quinta l’emprim Z A prim, pia Z A plus A A prim.',
    'geo.similar.feedback.one-ratio':
      'I na basta betg, sch’ina vart correspunda. Tar rectangels sumegliants vegnan omaduas varts multiplitgadas cun il medem factur. Cumpareglia vart curta : vart lunga en omadus.',
    'geo.similar.feedback.one-ratio.spoken':
      'I na basta betg, sch’ina vart correspunda. Tar rectangels sumegliants vegnan omaduas varts multiplitgadas cun il medem factur. Cumpareglia vart curta tras vart lunga en omadus.',
    'geo.similar.feedback.added':
      'Tar figuras sumegliantas vegn multiplitgà, betg addà. Tschertga l’emprim il factur d’engrondiment da duas varts correspundentas.',
    'geo.similar.feedback.wrong-pair':
      'Ti has attribuì las varts tenor lur posiziun en il maletg. Varts correspundentas èn visavi d’anguls tuttina gronds: {s} tutga tar {t}.',
    'geo.similar.lesson.ratios':
      'Duas figuras èn sumegliantas, sch’ina è in engrondiment u in empitschniment da l’autra. Tar rectangels cumparegliasch ti vart curta : vart lunga. 4 cm × 6 cm e 6 cm × 9 cm èn sumegliants: {eq1} ed {eq2}. 6 cm × 8 cm n’è betg: {eq3}.',
    'geo.similar.lesson.ratios.spoken':
      'Duas figuras èn sumegliantas, sch’ina è in engrondiment u in empitschniment da l’autra. Tar rectangels cumparegliasch ti vart curta tras vart lunga. 4 giada 6 e 6 giada 9 centimeters èn sumegliants: {eq1} ed {eq2}. 6 giada 8 centimeters n’è betg: {eq3}.',
    'geo.similar.lesson.match':
      'Tar triangels sumegliants èn anguls correspundents tuttina gronds. Varts correspundentas èn visavi d’anguls tuttina gronds. Sch’in triangel è volvì u reflectà, fa attenziun als anguls, betg a la posiziun.',
    'geo.similarity.summary.h-enlarge': 'Engrondir ed empitschnir',
    'geo.similarity.summary.enlarge-rule':
      'Mintga lunghezza vegn multiplitgada cun il medem factur d’engrondiment k. k pli grond che 1 engrondescha, k pli pitschen che 1 empitschnescha. Il factur chattas ti uschia: k = maletg : original.',
    'geo.similarity.summary.enlarge-rule.spoken':
      'Mintga lunghezza vegn multiplitgada cun il medem factur d’engrondiment k. k pli grond che 1 engrondescha, k pli pitschen che 1 empitschnescha. Il factur chattas ti uschia: maletg tras original.',
    'geo.similarity.summary.enlarge-table':
      'In rectangel da 4 cm × 6 cm, engrondì cun k = {k}: 10 cm × 15 cm.',
    'geo.similarity.summary.enlarge-table.spoken':
      'In rectangel da 4 giada 6 centimeters, engrondì cun k = {k}: 10 giada 15 centimeters.',
    'geo.similarity.summary.photo':
      'Giada, betg plus: Tgi che dumbra latiers tar omaduas varts tuttina bler, mida la furma (a dretga).',
    'geo.similarity.summary.h-angles-areas': 'Anguls e surfatschas',
    'geo.similarity.summary.angles': 'Anguls restan tuttina gronds, la furma na sa mida betg.',
    'geo.similarity.summary.area-rule': 'Surfatschas vegnan multiplitgadas cun k giada k.',
    'geo.similarity.summary.area-picture': 'Cun il factur 3 va l’original 9 giadas en il maletg.',
    'geo.similarity.summary.h-similar': 'Figuras sumegliantas',
    'geo.similarity.summary.similar-rule':
      'Duas figuras èn sumegliantas, sch’ina è in engrondiment u in empitschniment da l’autra, era volvida u reflectada. Ils anguls èn tuttina, e las varts han la medema proporziun: {eq}.',
    'geo.similarity.word.similar': 'sumegliant',
    'geo.similarity.word.similar.meaning': 'Medema furma, ma forsa in’autra grondezza.',
    'geo.similarity.word.factor': 'factur d’engrondiment',
    'geo.similarity.word.factor.meaning':
      'Il dumber k, cun il qual mintga lunghezza vegn multiplitgada.',
    'geo.similarity.word.enlargement': 'engrondiment',
    'geo.similarity.word.enlargement.meaning':
      'Tut las lunghezzas vegnan multiplitgadas cun in k pli grond che 1.',
    'geo.similarity.word.reduction': 'empitschniment',
    'geo.similarity.word.reduction.meaning':
      'Tut las lunghezzas vegnan multiplitgadas cun in k pli pitschen che 1.',
    'geo.similarity.word.corresponding': 'varts correspundentas',
    'geo.similarity.word.corresponding.meaning':
      'Varts che tutgan ensemen. Ellas èn visavi d’anguls tuttina gronds.',
    'geo.similarity.word.ratio': 'proporziun',
    'geo.similarity.word.ratio.meaning':
      'In cumparegl cun divider, per exempel vart curta : vart lunga.',
    'geo.similarity.word.ratio.meaning.spoken':
      'In cumparegl cun divider, per exempel vart curta tras vart lunga.',
    'geo.similarity.use.photo.who': 'En la vita da mintgadi',
    'geo.similarity.use.photo':
      'In scolar lascha stampar ina fotografia da 10 cm × 15 cm en il format 13 cm × 18 cm. I vala {eq}, ma {f} na sa lascha betg scursanir. Ils formats n’èn betg sumegliants: I vegn taglià davent ina strivla, u i resta in ur alv.',
    'geo.similarity.use.photo.spoken':
      'In scolar lascha stampar ina fotografia da 10 giada 15 centimeters en il format 13 giada 18 centimeters. I vala {eq}, ma {f} na sa lascha betg scursanir. Ils formats n’èn betg sumegliants: I vegn taglià davent ina strivla, u i resta in ur alv.',
    'geo.similarity.use.cake.who': 'Cun far pasta a chasa',
    'geo.similarity.use.cake':
      'In recept è per ina furma radunda cun 20 cm diameter. La nova furma ha 30 cm, pia k = {k}. La surfatscha crescha cun k giada k = {k2}: I dovra in pau dapli che dubel uschè bler pasta.',
    'geo.similarity.use.cake.slider': 'Diameter da la nova furma (cm)',
    'geo.similarity.use.cake.k': 'Factur d’engrondiment k',
    'geo.similarity.use.cake.dough': 'Uschè bleras giadas il recept',
    'geo.similarity.use.poster.who': 'Poligrafa EFZ',
    'geo.similarity.use.poster':
      'Ella engrondescha in layout da A4 ({w} cm × {h} cm) sin A3 ({h} cm × {H} cm). Il factur d’engrondiment è var {k}, la surfatscha sa dubla. Perquai che A4 ed A3 èn sumegliants, va il layout senza vegnir dischfurmà.',
    'geo.similarity.use.poster.spoken':
      'Ella engrondescha in layout da A4 ({w} giada {h} centimeters) sin A3 ({h} giada {H} centimeters). Il factur d’engrondiment è var {k}, la surfatscha sa dubla. Perquai che A4 ed A3 èn sumegliants, va il layout senza vegnir dischfurmà.',
    'geo.similarity.use.plan.who': 'Dissegnadra EFZ, architectura',
    'geo.similarity.use.plan':
      'Ella dissegna in plan en la scala 1:50 ed in detagl en la scala 1:10. In mir da 4 m è 8 cm lung en il plan, 40 cm en il detagl. Omadus dissegns èn empitschniments dal mir vair.',
    'geo.similarity.use.plan.slider': 'Lunghezza dal mir (m)',
    'geo.similarity.use.plan.l50': 'En il plan 1:50',
    'geo.similarity.use.plan.l10': 'En il detagl 1:10',
  },
}
