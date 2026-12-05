/**
 * Messages of qty.length (vocabulary: theory.md section 9), in all five locales. Decimals in texts
 * follow the locale notation (2,05 m in fr-CH and it-CH). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

/** A select over the five units, e.g. `{u, select, km {Kilometer} …}`. */
const units = (arg: string, km: string, m: string, dm: string, cm: string, mm: string) =>
  `{${arg}, select, km {${km}} m {${m}} dm {${dm}} cm {${cm}} mm {${mm}} other {{${arg}}}}`

const de = (arg: string) =>
  units(arg, 'Kilometer', 'Meter', 'Dezimeter', 'Zentimeter', 'Millimeter')
const deDat = (arg: string) =>
  units(arg, 'Kilometern', 'Metern', 'Dezimetern', 'Zentimetern', 'Millimetern')
const en = (arg: string) =>
  units(arg, 'kilometres', 'metres', 'decimetres', 'centimetres', 'millimetres')
/** "1 metre", "3.45 metres". */
const enCount = (one: string) => `{v, plural, one {# ${one}} other {# ${one}s}}`

const UNAME_DE = de('u')
const UDAT_DE = deDat('u')
const BIG_DE = de('big')
const SMALL_DE = de('small')
const BIG_DAT_DE = deDat('big')
const SMALL_DAT_DE = deDat('small')
const UNAME_EN = en('u')
const BIG_EN = en('big')
const SMALL_EN = en('small')
const Q_EN = units(
  'u',
  enCount('kilometre'),
  enCount('metre'),
  enCount('decimetre'),
  enCount('centimetre'),
  enCount('millimetre'),
)

const frU = (arg: string) =>
  units(arg, 'kilomètres', 'mètres', 'décimètres', 'centimètres', 'millimètres')
const itU = (arg: string) =>
  units(arg, 'chilometri', 'metri', 'decimetri', 'centimetri', 'millimetri')
const rmU = (arg: string) =>
  units(arg, 'kilometers', 'meters', 'decimeters', 'centimeters', 'millimeters')
/** "1 mètre", "3,45 mètres" (fr, it, rm). */
const count = (one: string, other: string) => `{v, plural, one {# ${one}} other {# ${other}}}`

const UNAME_FR = frU('u')
const BIG_FR = frU('big')
const SMALL_FR = frU('small')
const Q_FR = units(
  'u',
  count('kilomètre', 'kilomètres'),
  count('mètre', 'mètres'),
  count('décimètre', 'décimètres'),
  count('centimètre', 'centimètres'),
  count('millimètre', 'millimètres'),
)
const UNAME_IT = itU('u')
const BIG_IT = itU('big')
const SMALL_IT = itU('small')
const Q_IT = units(
  'u',
  count('chilometro', 'chilometri'),
  count('metro', 'metri'),
  count('decimetro', 'decimetri'),
  count('centimetro', 'centimetri'),
  count('millimetro', 'millimetri'),
)
const UNAME_RM = rmU('u')
const BIG_RM = rmU('big')
const SMALL_RM = rmU('small')
const Q_RM = units(
  'u',
  count('kilometer', 'kilometers'),
  count('meter', 'meters'),
  count('decimeter', 'decimeters'),
  count('centimeter', 'centimeters'),
  count('millimeter', 'millimeters'),
)

export const messages: Messages = {
  'de-CH': {
    'qty.length.q': `{v}${NBSP}{u}`,
    'qty.length.q.spoken': `{v} ${UNAME_DE}`,
    'qty.length.unit.km': 'km',
    'qty.length.unit.m': 'm',
    'qty.length.unit.dm': 'dm',
    'qty.length.unit.cm': 'cm',
    'qty.length.unit.mm': 'mm',
    'qty.length.eq': '{a} = {b}',
    'qty.length.eq.spoken': '{a} sind {b}',
    'qty.length.sum': '{a} + {b} = {c}',
    'qty.length.sum.spoken': '{a} plus {b} sind {c}',
    'qty.length.split': '{a} = {b} + {c}',
    'qty.length.split.spoken': '{a} sind {b} plus {c}',
    'qty.length.rel': '{a} {rel, select, lt {<} gt {>} other {=}} {b}',
    'qty.length.rel.spoken':
      '{a} {rel, select, lt {ist kürzer als} gt {ist länger als} other {ist gleich lang wie}} {b}',

    'qty.length.prompt.convert': `Wie viele ${UNAME_DE} sind {a}?`,
    'qty.length.prompt.split': 'Schreibe {a} in {big} und {small}.',
    'qty.length.prompt.split.spoken': `Schreibe {a} in ${BIG_DAT_DE} und ${SMALL_DAT_DE}.`,
    'qty.length.prompt.compare': 'Vergleiche {a} und {b}. Was stimmt?',
    'qty.length.step.factor': 'Es gilt: {eq}.',
    'qty.length.step.chain': 'Das sind {n} Stufen, jede mal 10: {eq}.',
    'qty.length.step.times': 'Die Einheit wird kleiner, die Zahl grösser: {eq}.',
    'qty.length.step.divide': 'Die Einheit wird grösser, die Zahl kleiner: {eq}.',
    'qty.length.step.part': 'Wandle um: {eq}.',
    'qty.length.step.add': 'Zusammen: {sum}.',
    'qty.length.step.split': 'Zerlege: {sum}.',
    'qty.length.step.table': `In der Stellenwerttafel: Lies {a} bis zur Spalte {u}. Das gibt {r}.`,
    'qty.length.step.table.spoken': `In der Stellenwerttafel: Lies {a} bis zur Spalte ${UNAME_DE}. Das gibt {r}.`,
    'qty.length.step.table-split':
      'In der Stellenwerttafel: Bis zur Spalte {big} stehen die ganzen {big}, der Rest sind {small}.',
    'qty.length.step.table-split.spoken': `In der Stellenwerttafel: Bis zur Spalte ${BIG_DE} stehen die ganzen ${BIG_DE}, der Rest sind ${SMALL_DE}.`,
    'qty.length.step.compare': 'Jetzt haben beide dieselbe Einheit: {rel}.',
    'qty.length.hint.direction':
      '{dir, select, down {Die neue Einheit ist kleiner. Es braucht mehr davon: Die Zahl wird grösser.} other {Die neue Einheit ist grösser. Es braucht weniger davon: Die Zahl wird kleiner.}}',
    'qty.length.hint.factor': 'Denk daran: {eq}.',
    'qty.length.hint.mixed': `Wandle zuerst die ${BIG_DE} um. Dann zähle den Rest dazu.`,
    'qty.length.hint.split': `Wie viele ganze ${BIG_DE} stecken in {a}?`,
    'qty.length.hint.same-unit': `Schreibe beide Längen in ${UDAT_DE}.`,
    'qty.length.feedback.factor-ten':
      'Nicht jede Umwandlung ist mal 10. Es gilt: {eq}. Zähle die Stufen in der Stellenwerttafel.',
    'qty.length.feedback.wrong-direction':
      'Schau auf die Richtung: Eine kleinere Einheit braucht eine grössere Zahl, eine grössere Einheit eine kleinere Zahl.',
    'qty.length.feedback.mixed-joined':
      'Du hast die Zahlen von {a} nebeneinander geschrieben. Wandle zuerst den grossen Teil um, dann zähle den kleinen dazu. Es gilt: {eq}.',
    'qty.length.feedback.factor-hundred':
      'Kilo heisst tausend: 1 km sind 1000 m, nicht 100 m. Wie bei 1 kg = 1000 g.',
    'qty.length.feedback.km-mixed-joined':
      'Du hast die Zahlen von {a} nebeneinander geschrieben. {km} sind schon {m}. Zähle die Meter dazu.',
    'qty.length.feedback.digits-as-unit':
      'Die Ziffern nach dem Punkt gehören in die Spalten der Stellenwerttafel: Die erste Ziffer sind Zehntel, nicht die kleinste Einheit. Schreibe die Zahl in die Tafel.',
    'qty.length.feedback.zero-dropped':
      'Nach dem Punkt hat jede Stelle ihre Spalte. Fehlt eine Stelle, schreibst du eine 0: 2 m 5 cm sind 2.05 m, nicht 2.5 m.',
    'qty.length.feedback.wrong-factor':
      'Du hast um zwei Stellen verschoben. Es gilt: {eq}. Das sind drei Stellen.',

    'qty.length.measure.prompt': 'Wie lang ist der Streifen?',
    'qty.length.measure.prompt.mm': 'Wie viele Millimeter ist der Streifen lang?',
    'qty.length.measure.prompt.cm-mm':
      'Wie lang ist der Streifen? Schreibe Zentimeter und Millimeter.',
    'qty.length.measure.prompt.compare': 'Wie viel länger ist Streifen A als Streifen B?',
    'qty.length.measure.estimate.velo': 'Wie lang ist ein Velo ungefähr?',
    'qty.length.measure.estimate.velo.answer': 'Ein Velo ist ungefähr {q} lang.',
    'qty.length.measure.estimate.pencil': 'Wie lang ist ein neuer Farbstift ungefähr?',
    'qty.length.measure.estimate.pencil.answer': 'Ein neuer Farbstift ist ungefähr {q} lang.',
    'qty.length.measure.estimate.door': 'Wie hoch ist eine Tür ungefähr?',
    'qty.length.measure.estimate.door.answer': 'Eine Tür ist ungefähr {q} hoch.',
    'qty.length.measure.estimate.classroom': 'Wie lang ist ein Schulzimmer ungefähr?',
    'qty.length.measure.estimate.classroom.answer': 'Ein Schulzimmer ist ungefähr {q} lang.',
    'qty.length.measure.estimate.eraser': 'Wie lang ist ein Radiergummi ungefähr?',
    'qty.length.measure.estimate.eraser.answer': 'Ein Radiergummi ist ungefähr {q} lang.',
    'qty.length.measure.estimate.bus': 'Wie lang ist ein Bus ungefähr?',
    'qty.length.measure.estimate.bus.answer': 'Ein Bus ist ungefähr {q} lang.',
    'qty.length.measure.estimate.desk': 'Wie hoch ist ein Schultisch ungefähr?',
    'qty.length.measure.estimate.desk.answer': 'Ein Schultisch ist ungefähr {q} hoch.',
    'qty.length.measure.estimate.ant': 'Wie lang ist eine Ameise ungefähr?',
    'qty.length.measure.estimate.ant.answer': 'Eine Ameise ist ungefähr {q} lang.',
    'qty.length.measure.step.benchmark':
      'Vergleiche mit etwas, das du kennst: Ein Finger ist etwa 1 cm breit. Ein grosser Schritt ist etwa 1 m lang.',
    'qty.length.measure.step.both': 'Streifen A ist {a} lang, Streifen B ist {b} lang.',
    'qty.length.measure.step.longer': 'Rechne: {eq}. Streifen A ist {d} länger.',
    'qty.length.measure.step.from-zero': 'Der Streifen beginnt bei 0 und endet bei {to}.',
    'qty.length.measure.step.ends': 'Der Streifen beginnt bei {from} und endet bei {to}.',
    'qty.length.measure.step.take-away': 'Nimm den Anfang weg: {eq}.',
    'qty.length.measure.step.take-away-cm': 'Nimm den Anfang weg: {from} weniger. Es bleiben {l}.',
    'qty.length.measure.step.in-mm': '1 cm hat 10 mm: {eq}.',
    'qty.length.measure.step.length': 'Der Streifen ist {l} lang.',
    'qty.length.measure.hint.start': 'Schau, wo der Streifen anfängt.',
    'qty.length.measure.hint.count': 'Zähle die Schritte, nicht die Striche.',
    'qty.length.measure.hint.mm': 'Jeder kleine Strich ist 1 mm. 10 mm sind 1 cm.',
    'qty.length.measure.hint.imagine': 'Stell dir das Ding neben dir vor.',
    'qty.length.measure.hint.benchmark':
      'Ein Finger ist etwa 1 cm breit. Ein grosser Schritt ist etwa 1 m lang.',
    'qty.length.measure.hint.both': 'Miss zuerst beide Streifen.',
    'qty.length.measure.hint.longer': 'Wie viele Schritte hat A mehr als B?',
    'qty.length.measure.feedback.end-read':
      'Du hast das Ende abgelesen. Der Streifen beginnt bei {from}. Nimm den Anfang weg.',
    'qty.length.measure.feedback.ticks-counted':
      'Du hast die Striche gezählt. Zähle die Schritte. Der erste Strich ist die 0.',

    'qty.length.km.story.bike':
      'Mia fährt mit dem Velo {a} bis zum See. Dann fährt sie noch {b} bis zur Badi. Wie viele Meter fährt sie?',
    'qty.length.km.story.school':
      'Noah fährt {a} mit dem Bus. Dann geht er noch {b} zu Fuss zur Schule. Wie viele Meter lang ist sein Schulweg?',
    'qty.length.km.story.hike':
      'Eine Klasse wandert {a} bis zur Hütte und dann noch {b} bis zum Aussichtspunkt. Wie viele Meter wandert sie?',
    'qty.length.km.step.trip': 'Die ganze Strecke ist {r} lang.',
    'qty.length.km.hint.same-unit': 'Schreibe zuerst beide Strecken in Metern.',
    'qty.length.km.hint.kilo': 'Kilo heisst tausend: 1 km sind 1000 m.',

    'qty.length.decimal.prompt.add': `Wie viele ${UNAME_DE} sind {a} und {b} zusammen?`,
    'qty.length.decimal.step.same-unit': `Schreibe beide Längen in ${UDAT_DE}.`,
    'qty.length.decimal.hint.same-unit': `Schreibe zuerst beide Längen in ${UDAT_DE}.`,
    'qty.length.decimal.hint.table':
      'Schreibe die Zahl in die Stellenwerttafel: jede Ziffer in ihre Spalte.',

    'qty.length.measure.lesson.explain':
      'Ein Zentimeter ist ein Schritt auf dem Lineal. Zähle die Schritte von einem Ende des Streifens zum anderen. Beginnt der Streifen bei 2, nimm die 2 weg: Von 2 bis 9 sind es 7 cm.',
    'qty.length.units.lesson.table':
      'Schreibe 3 m 5 cm in die Stellenwerttafel: 3 in die Spalte m, 0 in die Spalte dm, 5 in die Spalte cm. Lies jetzt bis zur Spalte cm: 305 cm.',
    'qty.length.units.lesson.bundles':
      'Zehn mm sind ein cm, zehn cm sind ein dm, zehn dm sind ein m. Von m zu cm sind es zwei Stufen: mal 10, mal 10, also mal 100. Von m zu mm sind es drei Stufen: mal 1000.',
    'qty.length.units.lesson.direction':
      'Kleinere Einheit, grössere Zahl: 3 m sind 300 cm. Grössere Einheit, kleinere Zahl: 700 cm sind 7 m.',
    'qty.length.km.lesson.explain':
      'Kilo heisst tausend: 1 km sind 1000 m, wie 1 kg 1000 g sind. 2 km 50 m sind 2000 m und 50 m, also 2050 m. In der Tafel stehen zwischen km und m noch zwei Spalten.',
    'qty.length.decimal.lesson.explain':
      'Nach dem Punkt folgen die kleineren Einheiten: 3.45 m sind 3 m, 4 dm und 5 cm, also 345 cm. Fehlt eine Stelle, steht dort eine 0: 3.05 m sind 305 cm.',

    'qty.length.summary.h-measure': 'Messen',
    'qty.length.summary.measure':
      'Lege die 0 des Lineals an den Anfang. Geht das nicht, rechne Ende minus Anfang.',
    'qty.length.summary.measure-picture': 'Der Streifen geht von 2 cm bis 9 cm: Er ist 7 cm lang.',
    'qty.length.summary.h-units': 'Einheiten umwandeln',
    'qty.length.summary.units':
      'Zwischen km, m, dm, cm und mm: In die kleinere Einheit wird die Zahl grösser, in die grössere Einheit kleiner.',
    'qty.length.summary.table-picture':
      'Stellenwerttafel: Jede Spalte ist zehnmal so gross wie die Spalte rechts davon. 3 m 5 cm = 305 cm = 3.05 m.',
    'qty.length.summary.h-km': 'Kilometer',
    'qty.length.summary.km': 'Kilo heisst tausend. Zwischen km und m liegen drei Stellen.',
    'qty.length.summary.h-decimal': 'Längen mit Punkt',
    'qty.length.summary.decimal':
      'Die Stellen nach dem Punkt sind die kleineren Einheiten. Eine fehlende Stelle wird mit 0 gefüllt.',
    'qty.length.summary.benchmark':
      'Zum Schätzen: Ein Finger ist etwa 1 cm breit, eine Tür etwa 2 m hoch, ein Velo etwa 2 m lang.',
    'qty.length.word.length': 'Länge',
    'qty.length.word.length.meaning': 'Wie lang etwas ist, von einem Ende zum anderen.',
    'qty.length.word.unit': 'Masseinheit',
    'qty.length.word.unit.meaning': 'Das Mass, mit dem man misst: km, m, dm, cm oder mm.',
    'qty.length.word.convert': 'umwandeln',
    'qty.length.word.convert.meaning': 'Dieselbe Länge in einer anderen Einheit schreiben.',
    'qty.length.word.table': 'Stellenwerttafel',
    'qty.length.word.table.meaning':
      'Eine Tabelle mit einer Spalte für jede Einheit. Jede Ziffer steht in ihrer Spalte.',
    'qty.length.word.estimate': 'schätzen',
    'qty.length.word.estimate.meaning': 'Ungefähr sagen, wie lang etwas ist, ohne genau zu messen.',

    'qty.length.use.everyday': 'Im Alltag',
    'qty.length.use.door':
      'An jedem Geburtstag markiert ein Kind am Türrahmen, wie gross es ist. Letztes Jahr: 1 m 18 cm, dieses Jahr: 1 m 24 cm. Es ist 6 cm gewachsen.',
    'qty.length.use.jump':
      'Am Sporttag springt eine Schülerin 3.45 m weit, ihre Freundin 3.08 m. In Zentimetern: 345 cm − 308 cm = 37 cm.',
    'qty.length.use.bike':
      'Eine Familie macht eine Velotour. Auf den Wegweisern stehen die Etappen: 12.5 km, 8 km und 4.5 km. Zusammen sind das 25 km.',
    'qty.length.use.bike.slider': 'Dritte Etappe (km)',
    'qty.length.use.bike.total': 'Ganze Tour',
    'qty.length.use.mech.who': 'Polymechaniker EFZ',
    'qty.length.use.mech':
      'Auf technischen Zeichnungen stehen alle Masse in Millimetern. Ein Teil von 4.5 cm steht dort als 45 mm.',
    'qty.length.use.road.who': 'Strassenbauerin EFZ',
    'qty.length.use.road':
      'Sie markiert einen Velostreifen von 1.2 km Länge alle 50 m. 1.2 km sind 1200 m, also braucht es 24 Abschnitte.',
    'qty.length.use.road.slider': 'Länge des Streifens (km)',
    'qty.length.use.road.sections': 'Abschnitte von 50 m',
  },
  'fr-CH': {
    'qty.length.q': `{v}${NBSP}{u}`,
    'qty.length.q.spoken': Q_FR,
    'qty.length.unit.km': 'km',
    'qty.length.unit.m': 'm',
    'qty.length.unit.dm': 'dm',
    'qty.length.unit.cm': 'cm',
    'qty.length.unit.mm': 'mm',
    'qty.length.eq': '{a} = {b}',
    'qty.length.eq.spoken': '{a} égale {b}',
    'qty.length.sum': '{a} + {b} = {c}',
    'qty.length.sum.spoken': '{a} plus {b} égale {c}',
    'qty.length.split': '{a} = {b} + {c}',
    'qty.length.split.spoken': '{a} égale {b} plus {c}',
    'qty.length.rel': '{a} {rel, select, lt {<} gt {>} other {=}} {b}',
    'qty.length.rel.spoken':
      '{a} {rel, select, lt {est plus court que} gt {est plus long que} other {est aussi long que}} {b}',
    'qty.length.prompt.convert': `Combien de ${UNAME_FR} font {a}${NNBSP}?`,
    'qty.length.prompt.split': 'Écris {a} en {big} et {small}.',
    'qty.length.prompt.split.spoken': `Écris {a} en ${BIG_FR} et ${SMALL_FR}.`,
    'qty.length.prompt.compare': `Compare {a} et {b}. Qu’est-ce qui est juste${NNBSP}?`,
    'qty.length.step.factor': `On a${NBSP}: {eq}.`,
    'qty.length.step.chain': `Cela fait {n} étapes, chacune fois 10${NBSP}: {eq}.`,
    'qty.length.step.times': `L’unité devient plus petite, le nombre plus grand${NBSP}: {eq}.`,
    'qty.length.step.divide': `L’unité devient plus grande, le nombre plus petit${NBSP}: {eq}.`,
    'qty.length.step.part': `Convertis${NBSP}: {eq}.`,
    'qty.length.step.add': `Ensemble${NBSP}: {sum}.`,
    'qty.length.step.split': `Décompose${NBSP}: {sum}.`,
    'qty.length.step.table': `Dans le tableau de conversion${NBSP}: lis {a} jusqu’à la colonne {u}. Cela donne {r}.`,
    'qty.length.step.table.spoken': `Dans le tableau de conversion${NBSP}: lis {a} jusqu’à la colonne des ${UNAME_FR}. Cela donne {r}.`,
    'qty.length.step.table-split': `Dans le tableau de conversion${NBSP}: jusqu’à la colonne {big}, ce sont les {big} entiers. Le reste, ce sont des {small}.`,
    'qty.length.step.table-split.spoken': `Dans le tableau de conversion${NBSP}: jusqu’à la colonne des ${BIG_FR}, ce sont les ${BIG_FR} entiers. Le reste, ce sont des ${SMALL_FR}.`,
    'qty.length.step.compare': `Maintenant, les deux ont la même unité${NBSP}: {rel}.`,
    'qty.length.hint.direction': `{dir, select, down {La nouvelle unité est plus petite. Il en faut plus${NBSP}: le nombre devient plus grand.} other {La nouvelle unité est plus grande. Il en faut moins${NBSP}: le nombre devient plus petit.}}`,
    'qty.length.hint.factor': `Rappelle-toi${NBSP}: {eq}.`,
    'qty.length.hint.mixed': `Convertis d’abord les ${BIG_FR}. Puis ajoute le reste.`,
    'qty.length.hint.split': `Combien de ${BIG_FR} entiers y a-t-il dans {a}${NNBSP}?`,
    'qty.length.hint.same-unit': `Écris les deux longueurs en ${UNAME_FR}.`,
    'qty.length.feedback.factor-ten': `Toutes les conversions ne sont pas fois 10. On a${NBSP}: {eq}. Compte les étapes dans le tableau de conversion.`,
    'qty.length.feedback.wrong-direction': `Regarde le sens${NBSP}: une unité plus petite demande un nombre plus grand, une unité plus grande un nombre plus petit.`,
    'qty.length.feedback.mixed-joined': `Tu as écrit les nombres de {a} l’un à côté de l’autre. Convertis d’abord la grande partie, puis ajoute la petite. On a${NBSP}: {eq}.`,
    'qty.length.feedback.factor-hundred': `Kilo veut dire mille${NBSP}: 1 km, c’est 1000 m, pas 100 m. Comme 1 kg = 1000 g.`,
    'qty.length.feedback.km-mixed-joined':
      'Tu as écrit les nombres de {a} l’un à côté de l’autre. {km}, c’est déjà {m}. Ajoute les mètres.',
    'qty.length.feedback.digits-as-unit': `Les chiffres après la virgule vont dans les colonnes du tableau de conversion${NBSP}: le premier chiffre, ce sont les dixièmes, pas la plus petite unité. Écris le nombre dans le tableau.`,
    'qty.length.feedback.zero-dropped': `Après la virgule, chaque position a sa colonne. S’il manque une position, écris un 0${NBSP}: 2 m 5 cm, c’est 2,05 m, pas 2,5 m.`,
    'qty.length.feedback.wrong-factor': `Tu as décalé de deux positions. On a${NBSP}: {eq}. Ce sont trois positions.`,

    'qty.length.measure.prompt': `Quelle est la longueur de la bande${NNBSP}?`,
    'qty.length.measure.prompt.mm': `Combien de millimètres mesure la bande${NNBSP}?`,
    'qty.length.measure.prompt.cm-mm': `Quelle est la longueur de la bande${NNBSP}? Écris les centimètres et les millimètres.`,
    'qty.length.measure.prompt.compare': `De combien la bande A est-elle plus longue que la bande B${NNBSP}?`,
    'qty.length.measure.estimate.velo': `Environ quelle est la longueur d’un vélo${NNBSP}?`,
    'qty.length.measure.estimate.velo.answer': 'Un vélo mesure environ {q}.',
    'qty.length.measure.estimate.pencil': `Environ quelle est la longueur d’un crayon de couleur neuf${NNBSP}?`,
    'qty.length.measure.estimate.pencil.answer': 'Un crayon de couleur neuf mesure environ {q}.',
    'qty.length.measure.estimate.door': `Environ quelle est la hauteur d’une porte${NNBSP}?`,
    'qty.length.measure.estimate.door.answer': 'Une porte mesure environ {q} de haut.',
    'qty.length.measure.estimate.classroom': `Environ quelle est la longueur d’une salle de classe${NNBSP}?`,
    'qty.length.measure.estimate.classroom.answer':
      'Une salle de classe mesure environ {q} de long.',
    'qty.length.measure.estimate.eraser': `Environ quelle est la longueur d’une gomme${NNBSP}?`,
    'qty.length.measure.estimate.eraser.answer': 'Une gomme mesure environ {q}.',
    'qty.length.measure.estimate.bus': `Environ quelle est la longueur d’un bus${NNBSP}?`,
    'qty.length.measure.estimate.bus.answer': 'Un bus mesure environ {q}.',
    'qty.length.measure.estimate.desk': `Environ quelle est la hauteur d’une table d’école${NNBSP}?`,
    'qty.length.measure.estimate.desk.answer': 'Une table d’école mesure environ {q} de haut.',
    'qty.length.measure.estimate.ant': `Environ quelle est la longueur d’une fourmi${NNBSP}?`,
    'qty.length.measure.estimate.ant.answer': 'Une fourmi mesure environ {q}.',
    'qty.length.measure.step.benchmark': `Compare avec ce que tu connais${NBSP}: un doigt fait environ 1 cm de large. Un grand pas fait environ 1 m.`,
    'qty.length.measure.step.both': 'La bande A mesure {a}, la bande B mesure {b}.',
    'qty.length.measure.step.longer': `Calcule${NBSP}: {eq}. La bande A est plus longue de {d}.`,
    'qty.length.measure.step.from-zero': 'La bande commence à 0 et finit à {to}.',
    'qty.length.measure.step.ends': 'La bande commence à {from} et finit à {to}.',
    'qty.length.measure.step.take-away': `Enlève le début${NBSP}: {eq}.`,
    'qty.length.measure.step.take-away-cm': `Enlève le début${NBSP}: {from} de moins. Il reste {l}.`,
    'qty.length.measure.step.in-mm': `1 cm, c’est 10 mm${NBSP}: {eq}.`,
    'qty.length.measure.step.length': 'La bande mesure {l}.',
    'qty.length.measure.hint.start': 'Regarde où la bande commence.',
    'qty.length.measure.hint.count': 'Compte les pas entre les traits.',
    'qty.length.measure.hint.mm': 'Chaque petit trait vaut 1 mm. 10 mm font 1 cm.',
    'qty.length.measure.hint.imagine': 'Imagine la chose à côté de toi.',
    'qty.length.measure.hint.benchmark':
      'Un doigt fait environ 1 cm de large. Un grand pas fait environ 1 m.',
    'qty.length.measure.hint.both': 'Mesure d’abord les deux bandes.',
    'qty.length.measure.hint.longer': `Combien de pas de plus a la bande A${NNBSP}?`,
    'qty.length.measure.feedback.end-read':
      'Tu as lu la fin. La bande commence à {from}. Enlève le début.',
    'qty.length.measure.feedback.ticks-counted':
      'Tu as compté les traits. Compte les pas. Le premier trait, c’est le 0.',

    'qty.length.km.story.bike': `Mia roule à vélo {a} jusqu’au lac. Puis elle roule encore {b} jusqu’à la piscine. Combien de mètres roule-t-elle${NNBSP}?`,
    'qty.length.km.story.school': `Noah fait {a} en bus. Puis il marche encore {b} jusqu’à l’école. Combien de mètres mesure son chemin de l’école${NNBSP}?`,
    'qty.length.km.story.hike': `Une classe marche {a} jusqu’à la cabane, puis encore {b} jusqu’au point de vue. Combien de mètres marche-t-elle${NNBSP}?`,
    'qty.length.km.step.trip': 'Le trajet entier mesure {r}.',
    'qty.length.km.hint.same-unit': 'Écris d’abord les deux distances en mètres.',
    'qty.length.km.hint.kilo': `Kilo veut dire mille${NBSP}: 1 km, c’est 1000 m.`,

    'qty.length.decimal.prompt.add': `Combien de ${UNAME_FR} font {a} et {b} ensemble${NNBSP}?`,
    'qty.length.decimal.step.same-unit': `Écris les deux longueurs en ${UNAME_FR}.`,
    'qty.length.decimal.hint.same-unit': `Écris d’abord les deux longueurs en ${UNAME_FR}.`,
    'qty.length.decimal.hint.table': `Écris le nombre dans le tableau de conversion${NBSP}: chaque chiffre dans sa colonne.`,

    'qty.length.measure.lesson.explain': `Un centimètre, c’est un pas sur la règle. Compte les pas d’un bout de la bande à l’autre. Si la bande commence à 2, enlève le 2${NBSP}: de 2 à 9, il y a 7 cm.`,
    'qty.length.units.lesson.table': `Écris 3 m 5 cm dans le tableau de conversion${NBSP}: 3 dans la colonne m, 0 dans la colonne dm, 5 dans la colonne cm. Lis maintenant jusqu’à la colonne cm${NBSP}: 305 cm.`,
    'qty.length.units.lesson.bundles': `Dix mm font un cm, dix cm font un dm, dix dm font un m. De m à cm, il y a deux étapes${NBSP}: fois 10, fois 10, donc fois 100. De m à mm, il y a trois étapes${NBSP}: fois 1000.`,
    'qty.length.units.lesson.direction': `Unité plus petite, nombre plus grand${NBSP}: 3 m font 300 cm. Unité plus grande, nombre plus petit${NBSP}: 700 cm font 7 m.`,
    'qty.length.km.lesson.explain': `Kilo veut dire mille${NBSP}: 1 km, c’est 1000 m, comme 1 kg, c’est 1000 g. 2 km 50 m, c’est 2000 m et 50 m, donc 2050 m. Dans le tableau, il y a encore deux colonnes entre km et m.`,
    'qty.length.decimal.lesson.explain': `Après la virgule viennent les unités plus petites${NBSP}: 3,45 m, c’est 3 m, 4 dm et 5 cm, donc 345 cm. S’il manque une position, on écrit un 0${NBSP}: 3,05 m, c’est 305 cm.`,

    'qty.length.summary.h-measure': 'Mesurer',
    'qty.length.summary.measure':
      'Pose le 0 de la règle au début. Si ce n’est pas possible, calcule la fin moins le début.',
    'qty.length.summary.measure-picture': `La bande va de 2 cm à 9 cm${NBSP}: elle mesure 7 cm.`,
    'qty.length.summary.h-units': 'Convertir des unités',
    'qty.length.summary.units': `Entre km, m, dm, cm et mm${NBSP}: vers une unité plus petite, le nombre devient plus grand${NNBSP}; vers une unité plus grande, plus petit.`,
    'qty.length.summary.table-picture': `Tableau de conversion${NBSP}: chaque colonne vaut dix fois la colonne à sa droite. 3 m 5 cm = 305 cm = 3,05 m.`,
    'qty.length.summary.h-km': 'Kilomètres',
    'qty.length.summary.km': 'Kilo veut dire mille. Entre km et m, il y a trois positions.',
    'qty.length.summary.h-decimal': 'Longueurs à virgule',
    'qty.length.summary.decimal':
      'Les positions après la virgule sont les unités plus petites. Une position vide est remplie par un 0.',
    'qty.length.summary.benchmark': `Pour estimer${NBSP}: un doigt fait environ 1 cm de large, une porte environ 2 m de haut, un vélo environ 2 m de long.`,
    'qty.length.word.length': 'longueur',
    'qty.length.word.length.meaning': 'Combien une chose est longue, d’un bout à l’autre.',
    'qty.length.word.unit': 'unité de mesure',
    'qty.length.word.unit.meaning': `Ce avec quoi on mesure${NBSP}: km, m, dm, cm ou mm.`,
    'qty.length.word.convert': 'convertir',
    'qty.length.word.convert.meaning': 'Écrire la même longueur dans une autre unité.',
    'qty.length.word.table': 'tableau de conversion',
    'qty.length.word.table.meaning':
      'Un tableau avec une colonne pour chaque unité. Chaque chiffre est dans sa colonne.',
    'qty.length.word.estimate': 'estimer',
    'qty.length.word.estimate.meaning':
      'Dire à peu près quelle est la longueur d’une chose, sans mesurer exactement.',

    'qty.length.use.everyday': 'Au quotidien',
    'qty.length.use.door': `À chaque anniversaire, un enfant marque sa taille sur le cadre de la porte. L’an dernier${NBSP}: 1 m 18 cm, cette année${NBSP}: 1 m 24 cm. Il a grandi de 6 cm.`,
    'qty.length.use.jump': `À la journée sportive, une élève saute 3,45 m, son amie 3,08 m. En centimètres${NBSP}: 345 cm − 308 cm = 37 cm.`,
    'qty.length.use.bike': `Une famille fait un tour à vélo. Sur les panneaux, il y a les étapes${NBSP}: 12,5 km, 8 km et 4,5 km. Ensemble, cela fait 25 km.`,
    'qty.length.use.bike.slider': 'Troisième étape (km)',
    'qty.length.use.bike.total': 'Tour entier',
    'qty.length.use.mech.who': 'Polymécanicien CFC',
    'qty.length.use.mech':
      'Sur les dessins techniques, toutes les mesures sont en millimètres. Une pièce de 4,5 cm y est notée 45 mm.',
    'qty.length.use.road.who': 'Constructrice de routes CFC',
    'qty.length.use.road':
      'Elle marque une piste cyclable de 1,2 km tous les 50 m. 1,2 km, c’est 1200 m, il faut donc 24 tronçons.',
    'qty.length.use.road.slider': 'Longueur de la piste (km)',
    'qty.length.use.road.sections': 'Tronçons de 50 m',
  },
  'it-CH': {
    'qty.length.q': `{v}${NBSP}{u}`,
    'qty.length.q.spoken': Q_IT,
    'qty.length.unit.km': 'km',
    'qty.length.unit.m': 'm',
    'qty.length.unit.dm': 'dm',
    'qty.length.unit.cm': 'cm',
    'qty.length.unit.mm': 'mm',
    'qty.length.eq': '{a} = {b}',
    'qty.length.eq.spoken': '{a} è uguale a {b}',
    'qty.length.sum': '{a} + {b} = {c}',
    'qty.length.sum.spoken': '{a} più {b} è uguale a {c}',
    'qty.length.split': '{a} = {b} + {c}',
    'qty.length.split.spoken': '{a} è uguale a {b} più {c}',
    'qty.length.rel': '{a} {rel, select, lt {<} gt {>} other {=}} {b}',
    'qty.length.rel.spoken':
      '{a} {rel, select, lt {è più corto di} gt {è più lungo di} other {è lungo quanto}} {b}',
    'qty.length.prompt.convert': `Quanti ${UNAME_IT} sono {a}?`,
    'qty.length.prompt.split': 'Scrivi {a} in {big} e {small}.',
    'qty.length.prompt.split.spoken': `Scrivi {a} in ${BIG_IT} e ${SMALL_IT}.`,
    'qty.length.prompt.compare': 'Confronta {a} e {b}. Che cosa è giusto?',
    'qty.length.step.factor': 'Vale: {eq}.',
    'qty.length.step.chain': 'Sono {n} passaggi, ognuno per 10: {eq}.',
    'qty.length.step.times': 'L’unità diventa più piccola, il numero più grande: {eq}.',
    'qty.length.step.divide': 'L’unità diventa più grande, il numero più piccolo: {eq}.',
    'qty.length.step.part': 'Converti: {eq}.',
    'qty.length.step.add': 'Insieme: {sum}.',
    'qty.length.step.split': 'Scomponi: {sum}.',
    'qty.length.step.table':
      'Nella tabella di conversione: leggi {a} fino alla colonna {u}. Risulta {r}.',
    'qty.length.step.table.spoken': `Nella tabella di conversione: leggi {a} fino alla colonna dei ${UNAME_IT}. Risulta {r}.`,
    'qty.length.step.table-split':
      'Nella tabella di conversione: fino alla colonna {big} ci sono i {big} interi, il resto sono {small}.',
    'qty.length.step.table-split.spoken': `Nella tabella di conversione: fino alla colonna dei ${BIG_IT} ci sono i ${BIG_IT} interi, il resto sono ${SMALL_IT}.`,
    'qty.length.step.compare': 'Ora tutte e due hanno la stessa unità: {rel}.',
    'qty.length.hint.direction':
      '{dir, select, down {La nuova unità è più piccola. Ne servono di più: il numero diventa più grande.} other {La nuova unità è più grande. Ne servono di meno: il numero diventa più piccolo.}}',
    'qty.length.hint.factor': 'Ricorda: {eq}.',
    'qty.length.hint.mixed': `Converti prima i ${BIG_IT}. Poi aggiungi il resto.`,
    'qty.length.hint.split': `Quanti ${BIG_IT} interi ci sono in {a}?`,
    'qty.length.hint.same-unit': `Scrivi le due lunghezze in ${UNAME_IT}.`,
    'qty.length.feedback.factor-ten':
      'Non tutte le conversioni sono per 10. Vale: {eq}. Conta i passaggi nella tabella di conversione.',
    'qty.length.feedback.wrong-direction':
      'Guarda la direzione: un’unità più piccola richiede un numero più grande, un’unità più grande un numero più piccolo.',
    'qty.length.feedback.mixed-joined':
      'Hai scritto i numeri di {a} uno accanto all’altro. Converti prima la parte grande, poi aggiungi quella piccola. Vale: {eq}.',
    'qty.length.feedback.factor-hundred':
      'Chilo vuol dire mille: 1 km sono 1000 m, non 100 m. Come 1 kg = 1000 g.',
    'qty.length.feedback.km-mixed-joined':
      'Hai scritto i numeri di {a} uno accanto all’altro. {km} sono già {m}. Aggiungi i metri.',
    'qty.length.feedback.digits-as-unit':
      'Le cifre dopo la virgola vanno nelle colonne della tabella di conversione: la prima cifra sono i decimi, non l’unità più piccola. Scrivi il numero nella tabella.',
    'qty.length.feedback.zero-dropped':
      'Dopo la virgola ogni posizione ha la sua colonna. Se manca una posizione, scrivi uno 0: 2 m 5 cm sono 2,05 m, non 2,5 m.',
    'qty.length.feedback.wrong-factor':
      'Hai spostato di due posizioni. Vale: {eq}. Sono tre posizioni.',

    'qty.length.measure.prompt': 'Quanto è lunga la striscia?',
    'qty.length.measure.prompt.mm': 'Quanti millimetri è lunga la striscia?',
    'qty.length.measure.prompt.cm-mm':
      'Quanto è lunga la striscia? Scrivi centimetri e millimetri.',
    'qty.length.measure.prompt.compare': 'Di quanto la striscia A è più lunga della striscia B?',
    'qty.length.measure.estimate.velo': 'Quanto è lunga circa una bicicletta?',
    'qty.length.measure.estimate.velo.answer': 'Una bicicletta è lunga circa {q}.',
    'qty.length.measure.estimate.pencil': 'Quanto è lunga circa una matita colorata nuova?',
    'qty.length.measure.estimate.pencil.answer': 'Una matita colorata nuova è lunga circa {q}.',
    'qty.length.measure.estimate.door': 'Quanto è alta circa una porta?',
    'qty.length.measure.estimate.door.answer': 'Una porta è alta circa {q}.',
    'qty.length.measure.estimate.classroom': 'Quanto è lunga circa un’aula?',
    'qty.length.measure.estimate.classroom.answer': 'Un’aula è lunga circa {q}.',
    'qty.length.measure.estimate.eraser': 'Quanto è lunga circa una gomma?',
    'qty.length.measure.estimate.eraser.answer': 'Una gomma è lunga circa {q}.',
    'qty.length.measure.estimate.bus': 'Quanto è lungo circa un autobus?',
    'qty.length.measure.estimate.bus.answer': 'Un autobus è lungo circa {q}.',
    'qty.length.measure.estimate.desk': 'Quanto è alto circa un banco di scuola?',
    'qty.length.measure.estimate.desk.answer': 'Un banco di scuola è alto circa {q}.',
    'qty.length.measure.estimate.ant': 'Quanto è lunga circa una formica?',
    'qty.length.measure.estimate.ant.answer': 'Una formica è lunga circa {q}.',
    'qty.length.measure.step.benchmark':
      'Confronta con qualcosa che conosci: un dito è largo circa 1 cm. Un passo grande è lungo circa 1 m.',
    'qty.length.measure.step.both': 'La striscia A è lunga {a}, la striscia B è lunga {b}.',
    'qty.length.measure.step.longer': 'Calcola: {eq}. La striscia A è più lunga di {d}.',
    'qty.length.measure.step.from-zero': 'La striscia comincia a 0 e finisce a {to}.',
    'qty.length.measure.step.ends': 'La striscia comincia a {from} e finisce a {to}.',
    'qty.length.measure.step.take-away': 'Togli l’inizio: {eq}.',
    'qty.length.measure.step.take-away-cm': 'Togli l’inizio: {from} in meno. Restano {l}.',
    'qty.length.measure.step.in-mm': '1 cm ha 10 mm: {eq}.',
    'qty.length.measure.step.length': 'La striscia è lunga {l}.',
    'qty.length.measure.hint.start': 'Guarda dove comincia la striscia.',
    'qty.length.measure.hint.count': 'Conta i passi, non le tacche.',
    'qty.length.measure.hint.mm': 'Ogni tacca piccola è 1 mm. 10 mm sono 1 cm.',
    'qty.length.measure.hint.imagine': 'Immagina la cosa accanto a te.',
    'qty.length.measure.hint.benchmark':
      'Un dito è largo circa 1 cm. Un passo grande è lungo circa 1 m.',
    'qty.length.measure.hint.both': 'Misura prima le due strisce.',
    'qty.length.measure.hint.longer': 'Quanti passi ha A più di B?',
    'qty.length.measure.feedback.end-read':
      'Hai letto la fine. La striscia comincia a {from}. Togli l’inizio.',
    'qty.length.measure.feedback.ticks-counted':
      'Hai contato le tacche. Conta i passi. La prima tacca è lo 0.',

    'qty.length.km.story.bike':
      'Mia va in bicicletta per {a} fino al lago. Poi fa ancora {b} fino alla piscina. Quanti metri percorre?',
    'qty.length.km.story.school':
      'Noah fa {a} in autobus. Poi cammina ancora {b} fino a scuola. Quanti metri è lunga la sua strada per la scuola?',
    'qty.length.km.story.hike':
      'Una classe cammina per {a} fino alla capanna e poi ancora {b} fino al belvedere. Quanti metri cammina?',
    'qty.length.km.step.trip': 'Tutto il percorso è lungo {r}.',
    'qty.length.km.hint.same-unit': 'Scrivi prima le due distanze in metri.',
    'qty.length.km.hint.kilo': 'Chilo vuol dire mille: 1 km sono 1000 m.',

    'qty.length.decimal.prompt.add': `Quanti ${UNAME_IT} sono {a} e {b} insieme?`,
    'qty.length.decimal.step.same-unit': `Scrivi le due lunghezze in ${UNAME_IT}.`,
    'qty.length.decimal.hint.same-unit': `Scrivi prima le due lunghezze in ${UNAME_IT}.`,
    'qty.length.decimal.hint.table':
      'Scrivi il numero nella tabella di conversione: ogni cifra nella sua colonna.',

    'qty.length.measure.lesson.explain':
      'Un centimetro è un passo sul righello. Conta i passi da un’estremità della striscia all’altra. Se la striscia comincia a 2, togli il 2: da 2 a 9 ci sono 7 cm.',
    'qty.length.units.lesson.table':
      'Scrivi 3 m 5 cm nella tabella di conversione: 3 nella colonna m, 0 nella colonna dm, 5 nella colonna cm. Ora leggi fino alla colonna cm: 305 cm.',
    'qty.length.units.lesson.bundles':
      'Dieci mm sono un cm, dieci cm sono un dm, dieci dm sono un m. Da m a cm ci sono due passaggi: per 10, per 10, quindi per 100. Da m a mm ci sono tre passaggi: per 1000.',
    'qty.length.units.lesson.direction':
      'Unità più piccola, numero più grande: 3 m sono 300 cm. Unità più grande, numero più piccolo: 700 cm sono 7 m.',
    'qty.length.km.lesson.explain':
      'Chilo vuol dire mille: 1 km sono 1000 m, come 1 kg sono 1000 g. 2 km 50 m sono 2000 m e 50 m, quindi 2050 m. Nella tabella, tra km e m ci sono ancora due colonne.',
    'qty.length.decimal.lesson.explain':
      'Dopo la virgola vengono le unità più piccole: 3,45 m sono 3 m, 4 dm e 5 cm, quindi 345 cm. Se manca una posizione, lì c’è uno 0: 3,05 m sono 305 cm.',

    'qty.length.summary.h-measure': 'Misurare',
    'qty.length.summary.measure':
      'Metti lo 0 del righello all’inizio. Se non si può, calcola fine meno inizio.',
    'qty.length.summary.measure-picture': 'La striscia va da 2 cm a 9 cm: è lunga 7 cm.',
    'qty.length.summary.h-units': 'Convertire unità',
    'qty.length.summary.units':
      'Tra km, m, dm, cm e mm: verso un’unità più piccola il numero diventa più grande, verso una più grande più piccolo.',
    'qty.length.summary.table-picture':
      'Tabella di conversione: ogni colonna vale dieci volte la colonna alla sua destra. 3 m 5 cm = 305 cm = 3,05 m.',
    'qty.length.summary.h-km': 'Chilometri',
    'qty.length.summary.km': 'Chilo vuol dire mille. Tra km e m ci sono tre posizioni.',
    'qty.length.summary.h-decimal': 'Lunghezze con la virgola',
    'qty.length.summary.decimal':
      'Le posizioni dopo la virgola sono le unità più piccole. Una posizione mancante si riempie con 0.',
    'qty.length.summary.benchmark':
      'Per stimare: un dito è largo circa 1 cm, una porta è alta circa 2 m, una bicicletta è lunga circa 2 m.',
    'qty.length.word.length': 'lunghezza',
    'qty.length.word.length.meaning': 'Quanto è lunga una cosa, da un’estremità all’altra.',
    'qty.length.word.unit': 'unità di misura',
    'qty.length.word.unit.meaning': 'Ciò con cui si misura: km, m, dm, cm o mm.',
    'qty.length.word.convert': 'convertire',
    'qty.length.word.convert.meaning': 'Scrivere la stessa lunghezza in un’altra unità.',
    'qty.length.word.table': 'tabella di conversione',
    'qty.length.word.table.meaning':
      'Una tabella con una colonna per ogni unità. Ogni cifra sta nella sua colonna.',
    'qty.length.word.estimate': 'stimare',
    'qty.length.word.estimate.meaning':
      'Dire più o meno quanto è lunga una cosa, senza misurarla esattamente.',

    'qty.length.use.everyday': 'Nella vita di tutti i giorni',
    'qty.length.use.door':
      'A ogni compleanno un bambino segna sullo stipite della porta quanto è alto. L’anno scorso: 1 m 18 cm, quest’anno: 1 m 24 cm. È cresciuto di 6 cm.',
    'qty.length.use.jump':
      'Alla giornata sportiva un’allieva salta 3,45 m, la sua amica 3,08 m. In centimetri: 345 cm − 308 cm = 37 cm.',
    'qty.length.use.bike':
      'Una famiglia fa un giro in bicicletta. Sui cartelli ci sono le tappe: 12,5 km, 8 km e 4,5 km. Insieme sono 25 km.',
    'qty.length.use.bike.slider': 'Terza tappa (km)',
    'qty.length.use.bike.total': 'Giro intero',
    'qty.length.use.mech.who': 'Polimeccanico AFC',
    'qty.length.use.mech':
      'Nei disegni tecnici tutte le misure sono in millimetri. Un pezzo di 4,5 cm vi è indicato come 45 mm.',
    'qty.length.use.road.who': 'Costruttrice stradale AFC',
    'qty.length.use.road':
      'Segna una pista ciclabile lunga 1,2 km ogni 50 m. 1,2 km sono 1200 m, quindi servono 24 tratti.',
    'qty.length.use.road.slider': 'Lunghezza della pista (km)',
    'qty.length.use.road.sections': 'Tratti di 50 m',
  },
  en: {
    'qty.length.q': `{v}${NBSP}{u}`,
    'qty.length.q.spoken': Q_EN,
    'qty.length.unit.km': 'km',
    'qty.length.unit.m': 'm',
    'qty.length.unit.dm': 'dm',
    'qty.length.unit.cm': 'cm',
    'qty.length.unit.mm': 'mm',
    'qty.length.eq': '{a} = {b}',
    'qty.length.eq.spoken': '{a} equals {b}',
    'qty.length.sum': '{a} + {b} = {c}',
    'qty.length.sum.spoken': '{a} plus {b} equals {c}',
    'qty.length.split': '{a} = {b} + {c}',
    'qty.length.split.spoken': '{a} equals {b} plus {c}',
    'qty.length.rel': '{a} {rel, select, lt {<} gt {>} other {=}} {b}',
    'qty.length.rel.spoken':
      '{a} {rel, select, lt {is shorter than} gt {is longer than} other {is as long as}} {b}',

    'qty.length.prompt.convert': `How many ${UNAME_EN} is {a}?`,
    'qty.length.prompt.split': 'Write {a} in {big} and {small}.',
    'qty.length.prompt.split.spoken': `Write {a} in ${BIG_EN} and ${SMALL_EN}.`,
    'qty.length.prompt.compare': 'Compare {a} and {b}. Which is true?',
    'qty.length.step.factor': 'Remember: {eq}.',
    'qty.length.step.chain': 'That is {n} steps, each times 10: {eq}.',
    'qty.length.step.times': 'The unit gets smaller, so the number gets larger: {eq}.',
    'qty.length.step.divide': 'The unit gets larger, so the number gets smaller: {eq}.',
    'qty.length.step.part': 'Convert: {eq}.',
    'qty.length.step.add': 'Together: {sum}.',
    'qty.length.step.split': 'Split: {sum}.',
    'qty.length.step.table': 'In the unit table: read {a} up to the {u} column. That gives {r}.',
    'qty.length.step.table.spoken': `In the unit table: read {a} up to the ${UNAME_EN} column. That gives {r}.`,
    'qty.length.step.table-split':
      'In the unit table: up to the {big} column are the whole {big}, the rest are {small}.',
    'qty.length.step.table-split.spoken': `In the unit table: up to the ${BIG_EN} column are the whole ${BIG_EN}, the rest are ${SMALL_EN}.`,
    'qty.length.step.compare': 'Now both have the same unit: {rel}.',
    'qty.length.hint.direction':
      '{dir, select, down {The new unit is smaller. You need more of them: the number gets larger.} other {The new unit is larger. You need fewer of them: the number gets smaller.}}',
    'qty.length.hint.factor': 'Remember: {eq}.',
    'qty.length.hint.mixed': `Convert the ${BIG_EN} first. Then add the rest.`,
    'qty.length.hint.split': `How many whole ${BIG_EN} are in {a}?`,
    'qty.length.hint.same-unit': `Write both lengths in ${UNAME_EN}.`,
    'qty.length.feedback.factor-ten':
      'Not every conversion is times 10. Remember: {eq}. Count the steps in the unit table.',
    'qty.length.feedback.wrong-direction':
      'Look at the direction: a smaller unit needs a larger number, a larger unit a smaller number.',
    'qty.length.feedback.mixed-joined':
      'You wrote the numbers of {a} side by side. Convert the large part first, then add the small part. Remember: {eq}.',
    'qty.length.feedback.factor-hundred':
      'Kilo means thousand: 1 km is 1000 m, not 100 m. Just like 1 kg = 1000 g.',
    'qty.length.feedback.km-mixed-joined':
      'You wrote the numbers of {a} side by side. {km} is already {m}. Add the metres to that.',
    'qty.length.feedback.digits-as-unit':
      'The digits after the point belong in the columns of the unit table: the first digit is tenths, not the smallest unit. Write the number into the table.',
    'qty.length.feedback.zero-dropped':
      'After the point every place has its column. If a place is missing, write a 0: 2 m 5 cm is 2.05 m, not 2.5 m.',
    'qty.length.feedback.wrong-factor':
      'You moved the digits by two places. Remember: {eq}. That is three places.',

    'qty.length.measure.prompt': 'How long is the strip?',
    'qty.length.measure.prompt.mm': 'How many millimetres long is the strip?',
    'qty.length.measure.prompt.cm-mm': 'How long is the strip? Write centimetres and millimetres.',
    'qty.length.measure.prompt.compare': 'How much longer is strip A than strip B?',
    'qty.length.measure.estimate.velo': 'About how long is a bike?',
    'qty.length.measure.estimate.velo.answer': 'A bike is about {q} long.',
    'qty.length.measure.estimate.pencil': 'About how long is a new coloured pencil?',
    'qty.length.measure.estimate.pencil.answer': 'A new coloured pencil is about {q} long.',
    'qty.length.measure.estimate.door': 'About how tall is a door?',
    'qty.length.measure.estimate.door.answer': 'A door is about {q} tall.',
    'qty.length.measure.estimate.classroom': 'About how long is a classroom?',
    'qty.length.measure.estimate.classroom.answer': 'A classroom is about {q} long.',
    'qty.length.measure.estimate.eraser': 'About how long is an eraser?',
    'qty.length.measure.estimate.eraser.answer': 'An eraser is about {q} long.',
    'qty.length.measure.estimate.bus': 'About how long is a bus?',
    'qty.length.measure.estimate.bus.answer': 'A bus is about {q} long.',
    'qty.length.measure.estimate.desk': 'About how high is a school desk?',
    'qty.length.measure.estimate.desk.answer': 'A school desk is about {q} high.',
    'qty.length.measure.estimate.ant': 'About how long is an ant?',
    'qty.length.measure.estimate.ant.answer': 'An ant is about {q} long.',
    'qty.length.measure.step.benchmark':
      'Compare with something you know: a finger is about 1 cm wide. A big step is about 1 m long.',
    'qty.length.measure.step.both': 'Strip A is {a} long, strip B is {b} long.',
    'qty.length.measure.step.longer': 'Work it out: {eq}. Strip A is {d} longer.',
    'qty.length.measure.step.from-zero': 'The strip starts at 0 and ends at {to}.',
    'qty.length.measure.step.ends': 'The strip starts at {from} and ends at {to}.',
    'qty.length.measure.step.take-away': 'Take away the start: {eq}.',
    'qty.length.measure.step.take-away-cm': 'Take away the start: {from} less. That leaves {l}.',
    'qty.length.measure.step.in-mm': '1 cm has 10 mm: {eq}.',
    'qty.length.measure.step.length': 'The strip is {l} long.',
    'qty.length.measure.hint.start': 'Look where the strip starts.',
    'qty.length.measure.hint.count': 'Count the steps, not the lines.',
    'qty.length.measure.hint.mm': 'Each small line is 1 mm. 10 mm make 1 cm.',
    'qty.length.measure.hint.imagine': 'Picture the thing next to you.',
    'qty.length.measure.hint.benchmark':
      'A finger is about 1 cm wide. A big step is about 1 m long.',
    'qty.length.measure.hint.both': 'Measure both strips first.',
    'qty.length.measure.hint.longer': 'How many more steps does A have than B?',
    'qty.length.measure.feedback.end-read':
      'You read the end. The strip starts at {from}. Take away the start.',
    'qty.length.measure.feedback.ticks-counted':
      'You counted the lines. Count the steps. The first line is 0.',

    'qty.length.km.story.bike':
      'Mia rides her bike {a} to the lake. Then she rides another {b} to the swimming pool. How many metres does she ride?',
    'qty.length.km.story.school':
      'Noah takes the bus for {a}. Then he walks another {b} to school. How many metres long is his way to school?',
    'qty.length.km.story.hike':
      'A class hikes {a} to the hut and then another {b} to the viewpoint. How many metres does the class hike?',
    'qty.length.km.step.trip': 'The whole way is {r} long.',
    'qty.length.km.hint.same-unit': 'Write both distances in metres first.',
    'qty.length.km.hint.kilo': 'Kilo means thousand: 1 km is 1000 m.',

    'qty.length.decimal.prompt.add': `How many ${UNAME_EN} are {a} and {b} together?`,
    'qty.length.decimal.step.same-unit': `Write both lengths in ${UNAME_EN}.`,
    'qty.length.decimal.hint.same-unit': `First write both lengths in ${UNAME_EN}.`,
    'qty.length.decimal.hint.table':
      'Write the number into the unit table: each digit in its column.',

    'qty.length.measure.lesson.explain':
      'A centimetre is one step on the ruler. Count the steps from one end of the strip to the other. If the strip starts at 2, take the 2 away: from 2 to 9 is 7 cm.',
    'qty.length.units.lesson.table':
      'Write 3 m 5 cm into the unit table: 3 in the m column, 0 in the dm column, 5 in the cm column. Now read up to the cm column: 305 cm.',
    'qty.length.units.lesson.bundles':
      'Ten mm make one cm, ten cm make one dm, ten dm make one m. From m to cm there are two steps: times 10, times 10, so times 100. From m to mm there are three steps: times 1000.',
    'qty.length.units.lesson.direction':
      'Smaller unit, larger number: 3 m is 300 cm. Larger unit, smaller number: 700 cm is 7 m.',
    'qty.length.km.lesson.explain':
      'Kilo means thousand: 1 km is 1000 m, just as 1 kg is 1000 g. 2 km 50 m is 2000 m and 50 m, so 2050 m. In the table there are two more columns between km and m.',
    'qty.length.decimal.lesson.explain':
      'After the point come the smaller units: 3.45 m is 3 m, 4 dm and 5 cm, so 345 cm. If a place is missing, it holds a 0: 3.05 m is 305 cm.',

    'qty.length.summary.h-measure': 'Measuring',
    'qty.length.summary.measure':
      'Put the 0 of the ruler at the start. If you cannot, work out end minus start.',
    'qty.length.summary.measure-picture': 'The strip goes from 2 cm to 9 cm: it is 7 cm long.',
    'qty.length.summary.h-units': 'Converting units',
    'qty.length.summary.units':
      'Between km, m, dm, cm and mm: into a smaller unit the number gets larger, into a larger unit smaller.',
    'qty.length.summary.table-picture':
      'Unit table: each column is ten times the column to its right. 3 m 5 cm = 305 cm = 3.05 m.',
    'qty.length.summary.h-km': 'Kilometres',
    'qty.length.summary.km': 'Kilo means thousand. Between km and m there are three places.',
    'qty.length.summary.h-decimal': 'Lengths with a decimal point',
    'qty.length.summary.decimal':
      'The places after the point are the smaller units. A missing place is filled with 0.',
    'qty.length.summary.benchmark':
      'For estimating: a finger is about 1 cm wide, a door about 2 m tall, a bike about 2 m long.',
    'qty.length.word.length': 'length',
    'qty.length.word.length.meaning': 'How long something is, from one end to the other.',
    'qty.length.word.unit': 'unit',
    'qty.length.word.unit.meaning': 'What you measure with: km, m, dm, cm or mm.',
    'qty.length.word.convert': 'to convert',
    'qty.length.word.convert.meaning': 'To write the same length in another unit.',
    'qty.length.word.table': 'unit table',
    'qty.length.word.table.meaning':
      'A table with one column for each unit. Each digit stands in its column.',
    'qty.length.word.estimate': 'to estimate',
    'qty.length.word.estimate.meaning':
      'To say roughly how long something is, without measuring exactly.',

    'qty.length.use.everyday': 'In everyday life',
    'qty.length.use.door':
      'On every birthday a child marks their height on the door frame. Last year: 1 m 18 cm, this year: 1 m 24 cm. The child has grown 6 cm.',
    'qty.length.use.jump':
      'At sports day a pupil jumps 3.45 m, her friend 3.08 m. In centimetres: 345 cm − 308 cm = 37 cm.',
    'qty.length.use.bike':
      'A family goes on a bike tour. The signposts show the stages: 12.5 km, 8 km and 4.5 km. Together that is 25 km.',
    'qty.length.use.bike.slider': 'Third stage (km)',
    'qty.length.use.bike.total': 'Whole tour',
    'qty.length.use.mech.who': 'Polymechanic EFZ',
    'qty.length.use.mech':
      'On technical drawings every measure is in millimetres. A part of 4.5 cm is written there as 45 mm.',
    'qty.length.use.road.who': 'Road builder EFZ',
    'qty.length.use.road':
      'She marks a cycle lane of 1.2 km every 50 m. 1.2 km is 1200 m, so there are 24 sections.',
    'qty.length.use.road.slider': 'Length of the lane (km)',
    'qty.length.use.road.sections': 'Sections of 50 m',
  },
  rm: {
    'qty.length.q': `{v}${NBSP}{u}`,
    'qty.length.q.spoken': Q_RM,
    'qty.length.unit.km': 'km',
    'qty.length.unit.m': 'm',
    'qty.length.unit.dm': 'dm',
    'qty.length.unit.cm': 'cm',
    'qty.length.unit.mm': 'mm',
    'qty.length.eq': '{a} = {b}',
    'qty.length.eq.spoken': '{a} èn {b}',
    'qty.length.sum': '{a} + {b} = {c}',
    'qty.length.sum.spoken': '{a} plus {b} èn {c}',
    'qty.length.split': '{a} = {b} + {c}',
    'qty.length.split.spoken': '{a} èn {b} plus {c}',
    'qty.length.rel': '{a} {rel, select, lt {<} gt {>} other {=}} {b}',
    'qty.length.rel.spoken':
      '{a} {rel, select, lt {è pli curt che} gt {è pli lung che} other {è uschè lung sco}} {b}',
    'qty.length.prompt.convert': `Quants ${UNAME_RM} èn {a}?`,
    'qty.length.prompt.split': 'Scriva {a} en {big} e {small}.',
    'qty.length.prompt.split.spoken': `Scriva {a} en ${BIG_RM} e ${SMALL_RM}.`,
    'qty.length.prompt.compare': 'Cumpara {a} e {b}. Tge è correct?',
    'qty.length.step.factor': 'I vala: {eq}.',
    'qty.length.step.chain': 'Quai èn {n} pass, mintgin giada 10: {eq}.',
    'qty.length.step.times': 'L’unitad daventa pli pitschna, il dumber pli grond: {eq}.',
    'qty.length.step.divide': 'L’unitad daventa pli gronda, il dumber pli pitschen: {eq}.',
    'qty.length.step.part': 'Convertescha: {eq}.',
    'qty.length.step.add': 'Ensemen: {sum}.',
    'qty.length.step.split': 'Decumpona: {sum}.',
    'qty.length.step.table':
      'En la tabella da conversiun: Legia {a} fin la colonna {u}. Quai dat {r}.',
    'qty.length.step.table.spoken': `En la tabella da conversiun: Legia {a} fin la colonna dals ${UNAME_RM}. Quai dat {r}.`,
    'qty.length.step.table-split':
      'En la tabella da conversiun: Fin la colonna {big} stattan ils {big} entirs, il rest èn {small}.',
    'qty.length.step.table-split.spoken': `En la tabella da conversiun: Fin la colonna dals ${BIG_RM} stattan ils ${BIG_RM} entirs, il rest èn ${SMALL_RM}.`,
    'qty.length.step.compare': 'Ussa han omadus la medema unitad: {rel}.',
    'qty.length.hint.direction':
      '{dir, select, down {La nova unitad è pli pitschna. I dovra dapli: Il dumber daventa pli grond.} other {La nova unitad è pli gronda. I dovra damain: Il dumber daventa pli pitschen.}}',
    'qty.length.hint.factor': 'Pensa: {eq}.',
    'qty.length.hint.mixed': `Convertescha l’emprim ils ${BIG_RM}. Lura dumbra il rest latiers.`,
    'qty.length.hint.split': `Quants ${BIG_RM} entirs èn en {a}?`,
    'qty.length.hint.same-unit': `Scriva omaduas lunghezzas en ${UNAME_RM}.`,
    'qty.length.feedback.factor-ten':
      'Betg mintga conversiun è giada 10. I vala: {eq}. Dumbra ils pass en la tabella da conversiun.',
    'qty.length.feedback.wrong-direction':
      'Guarda la direcziun: Ina unitad pli pitschna dovra in dumber pli grond, ina unitad pli gronda in dumber pli pitschen.',
    'qty.length.feedback.mixed-joined':
      'Ti has scrit ils dumbers da {a} in sper l’auter. Convertescha l’emprim la part gronda, lura dumbra la pitschna latiers. I vala: {eq}.',
    'qty.length.feedback.factor-hundred':
      'Kilo vul dir milli: 1 km èn 1000 m, betg 100 m. Sco 1 kg = 1000 g.',
    'qty.length.feedback.km-mixed-joined':
      'Ti has scrit ils dumbers da {a} in sper l’auter. {km} èn gia {m}. Dumbra ils meters latiers.',
    'qty.length.feedback.digits-as-unit':
      'Las cifras suenter il punct tutgan en las colonnas da la tabella da conversiun: L’emprima cifra èn ils decims, betg la pli pitschna unitad. Scriva il dumber en la tabella.',
    'qty.length.feedback.zero-dropped':
      'Suenter il punct ha mintga posiziun sia colonna. Sch’ina posiziun manca, scriva in 0: 2 m 5 cm èn 2.05 m, betg 2.5 m.',
    'qty.length.feedback.wrong-factor':
      'Ti has spustà per duas posiziuns. I vala: {eq}. Quai èn trais posiziuns.',

    'qty.length.measure.prompt': 'Quant lunga è la strivla?',
    'qty.length.measure.prompt.mm': 'Quants millimeters è la strivla lunga?',
    'qty.length.measure.prompt.cm-mm':
      'Quant lunga è la strivla? Scriva centimeters e millimeters.',
    'qty.length.measure.prompt.compare': 'Quant pli lunga è la strivla A che la strivla B?',
    'qty.length.measure.estimate.velo': 'Quant lung è in velo pressapauc?',
    'qty.length.measure.estimate.velo.answer': 'In velo è pressapauc {q} lung.',
    'qty.length.measure.estimate.pencil': 'Quant lung è in rispli da colur nov pressapauc?',
    'qty.length.measure.estimate.pencil.answer': 'In rispli da colur nov è pressapauc {q} lung.',
    'qty.length.measure.estimate.door': 'Quant aut è in isch pressapauc?',
    'qty.length.measure.estimate.door.answer': 'In isch è pressapauc {q} aut.',
    'qty.length.measure.estimate.classroom': 'Quant lunga è ina stanza da scola pressapauc?',
    'qty.length.measure.estimate.classroom.answer': 'Ina stanza da scola è pressapauc {q} lunga.',
    'qty.length.measure.estimate.eraser': 'Quant lunga è ina gumma pressapauc?',
    'qty.length.measure.estimate.eraser.answer': 'Ina gumma è pressapauc {q} lunga.',
    'qty.length.measure.estimate.bus': 'Quant lung è in bus pressapauc?',
    'qty.length.measure.estimate.bus.answer': 'In bus è pressapauc {q} lung.',
    'qty.length.measure.estimate.desk': 'Quant aut è in banc da scola pressapauc?',
    'qty.length.measure.estimate.desk.answer': 'In banc da scola è pressapauc {q} aut.',
    'qty.length.measure.estimate.ant': 'Quant lunga è ina furmicla pressapauc?',
    'qty.length.measure.estimate.ant.answer': 'Ina furmicla è pressapauc {q} lunga.',
    'qty.length.measure.step.benchmark':
      'Cumpara cun insatge che ti enconuschas: In det è var 1 cm lad. In pass grond è var 1 m lung.',
    'qty.length.measure.step.both': 'La strivla A è {a} lunga, la strivla B è {b} lunga.',
    'qty.length.measure.step.longer': 'Quinta: {eq}. La strivla A è {d} pli lunga.',
    'qty.length.measure.step.from-zero': 'La strivla cumenza tar 0 e finescha tar {to}.',
    'qty.length.measure.step.ends': 'La strivla cumenza tar {from} e finescha tar {to}.',
    'qty.length.measure.step.take-away': 'Prenda davent il cumenzament: {eq}.',
    'qty.length.measure.step.take-away-cm':
      'Prenda davent il cumenzament: {from} damain. I restan {l}.',
    'qty.length.measure.step.in-mm': '1 cm ha 10 mm: {eq}.',
    'qty.length.measure.step.length': 'La strivla è {l} lunga.',
    'qty.length.measure.hint.start': 'Guarda, nua che la strivla cumenza.',
    'qty.length.measure.hint.count': 'Dumbra ils pass, betg las lingias.',
    'qty.length.measure.hint.mm': 'Mintga lingia pitschna è 1 mm. 10 mm èn 1 cm.',
    'qty.length.measure.hint.imagine': 'Imaginescha la chaussa sper tai.',
    'qty.length.measure.hint.benchmark': 'In det è var 1 cm lad. In pass grond è var 1 m lung.',
    'qty.length.measure.hint.both': 'Mesira l’emprim omaduas strivlas.',
    'qty.length.measure.hint.longer': 'Quants pass ha A dapli che B?',
    'qty.length.measure.feedback.end-read':
      'Ti has legì la fin. La strivla cumenza tar {from}. Prenda davent il cumenzament.',
    'qty.length.measure.feedback.ticks-counted':
      'Ti has dumbrà las lingias. Dumbra ils pass. L’emprima lingia è il 0.',

    'qty.length.km.story.bike':
      'Mia va cun il velo {a} fin al lai. Lura va ella anc {b} fin al bogn. Quants meters va ella?',
    'qty.length.km.story.school':
      'Noah va {a} cun il bus. Lura va el anc {b} a pe a scola. Quants meters lunga è sia via da scola?',
    'qty.length.km.story.hike':
      'Ina classa chamina {a} fin a la chamona e lura anc {b} fin al punct da vista. Quants meters chamina ella?',
    'qty.length.km.step.trip': 'L’entira via è {r} lunga.',
    'qty.length.km.hint.same-unit': 'Scriva l’emprim omaduas distanzas en meters.',
    'qty.length.km.hint.kilo': 'Kilo vul dir milli: 1 km èn 1000 m.',

    'qty.length.decimal.prompt.add': `Quants ${UNAME_RM} èn {a} e {b} ensemen?`,
    'qty.length.decimal.step.same-unit': `Scriva omaduas lunghezzas en ${UNAME_RM}.`,
    'qty.length.decimal.hint.same-unit': `Scriva l’emprim omaduas lunghezzas en ${UNAME_RM}.`,
    'qty.length.decimal.hint.table':
      'Scriva il dumber en la tabella da conversiun: mintga cifra en sia colonna.',

    'qty.length.measure.lesson.explain':
      'In centimeter è in pass sin il lineal. Dumbra ils pass dad ina fin da la strivla a l’autra. Sche la strivla cumenza tar 2, prenda davent il 2: Da 2 fin 9 èn quai 7 cm.',
    'qty.length.units.lesson.table':
      'Scriva 3 m 5 cm en la tabella da conversiun: 3 en la colonna m, 0 en la colonna dm, 5 en la colonna cm. Legia ussa fin la colonna cm: 305 cm.',
    'qty.length.units.lesson.bundles':
      'Diesch mm èn in cm, diesch cm èn in dm, diesch dm èn in m. Da m a cm èn quai dus pass: giada 10, giada 10, pia giada 100. Da m a mm èn quai trais pass: giada 1000.',
    'qty.length.units.lesson.direction':
      'Unitad pli pitschna, dumber pli grond: 3 m èn 300 cm. Unitad pli gronda, dumber pli pitschen: 700 cm èn 7 m.',
    'qty.length.km.lesson.explain':
      'Kilo vul dir milli: 1 km èn 1000 m, sco 1 kg èn 1000 g. 2 km 50 m èn 2000 m e 50 m, pia 2050 m. En la tabella èn anc duas colonnas tranter km e m.',
    'qty.length.decimal.lesson.explain':
      'Suenter il punct vegnan las unitads pli pitschnas: 3.45 m èn 3 m, 4 dm e 5 cm, pia 345 cm. Sch’ina posiziun manca, stat là in 0: 3.05 m èn 305 cm.',

    'qty.length.summary.h-measure': 'Mesirar',
    'qty.length.summary.measure':
      'Metta il 0 dal lineal al cumenzament. Sche quai na va betg, quinta fin minus cumenzament.',
    'qty.length.summary.measure-picture': 'La strivla va da 2 cm fin 9 cm: Ella è 7 cm lunga.',
    'qty.length.summary.h-units': 'Convertir unitads',
    'qty.length.summary.units':
      'Tranter km, m, dm, cm e mm: En l’unitad pli pitschna daventa il dumber pli grond, en l’unitad pli gronda pli pitschen.',
    'qty.length.summary.table-picture':
      'Tabella da conversiun: Mintga colonna è diesch giadas uschè gronda sco la colonna a dretga. 3 m 5 cm = 305 cm = 3.05 m.',
    'qty.length.summary.h-km': 'Kilometers',
    'qty.length.summary.km': 'Kilo vul dir milli. Tranter km e m èn trais posiziuns.',
    'qty.length.summary.h-decimal': 'Lunghezzas cun punct',
    'qty.length.summary.decimal':
      'Las posiziuns suenter il punct èn las unitads pli pitschnas. Ina posiziun che manca vegn emplenida cun 0.',
    'qty.length.summary.benchmark':
      'Per stimar: In det è var 1 cm lad, in isch var 2 m aut, in velo var 2 m lung.',
    'qty.length.word.length': 'lunghezza',
    'qty.length.word.length.meaning': 'Quant lunga ch’ina chaussa è, dad ina fin a l’autra.',
    'qty.length.word.unit': 'unitad da mesira',
    'qty.length.word.unit.meaning': 'La mesira, cun la quala ins mesira: km, m, dm, cm u mm.',
    'qty.length.word.convert': 'convertir',
    'qty.length.word.convert.meaning': 'Scriver la medema lunghezza en in’autra unitad.',
    'qty.length.word.table': 'tabella da conversiun',
    'qty.length.word.table.meaning':
      'Ina tabella cun ina colonna per mintga unitad. Mintga cifra stat en sia colonna.',
    'qty.length.word.estimate': 'stimar',
    'qty.length.word.estimate.meaning':
      'Dir pressapauc quant lunga ch’ina chaussa è, senza mesirar exactamain.',

    'qty.length.use.everyday': 'En il mintgadi',
    'qty.length.use.door':
      'Mintga anniversari marca in uffant vi da la curnisch da l’isch, quant grond ch’el è. L’onn passà: 1 m 18 cm, quest onn: 1 m 24 cm. El è creschì 6 cm.',
    'qty.length.use.jump':
      'Al di da sport siglia ina scolara 3.45 m lunsch, sia amia 3.08 m. En centimeters: 345 cm − 308 cm = 37 cm.',
    'qty.length.use.bike':
      'Ina famiglia fa ina tura cun il velo. Sin las tavlas stattan las etappas: 12.5 km, 8 km e 4.5 km. Ensemen èn quai 25 km.',
    'qty.length.use.bike.slider': 'Terza etappa (km)',
    'qty.length.use.bike.total': 'Tura entira',
    'qty.length.use.mech.who': 'Polimecanicher AFC',
    'qty.length.use.mech':
      'Sin dissegns tecnics stattan tut las mesiras en millimeters. Ina part da 4.5 cm stat là sco 45 mm.',
    'qty.length.use.road.who': 'Constructura da vias AFC',
    'qty.length.use.road':
      'Ella marca ina sendina da velo da 1.2 km mintga 50 m. 1.2 km èn 1200 m, pia dovri 24 tschancuns.',
    'qty.length.use.road.slider': 'Lunghezza da la sendina (km)',
    'qty.length.use.road.sections': 'Tschancuns da 50 m',
  },
}
