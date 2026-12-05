/**
 * Messages of qty.mass-capacity (vocabulary: theory.md section 9) in all five locales;
 * Romansh is unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'qty.mass-capacity.equals': '{x} = {y}',
    'qty.mass-capacity.equals.spoken': '{x} sind {y}',
    'qty.mass-capacity.prompt.add.spoken': 'Rechne {a} plus {b}. Gib das Ergebnis in {unit} an.',
    'qty.mass-capacity.step.add-parts.spoken': 'Zähle beide Teile zusammen: {x} plus {y} gibt {z}.',
    'qty.mass-capacity.step.sum.spoken': 'Addiere: {x} plus {y} gibt {z}.',
    'qty.mass-capacity.unit.mg': 'mg',
    'qty.mass-capacity.unit.mg.spoken': '{n, plural, one {Milligramm} other {Milligramm}}',
    'qty.mass-capacity.unit.g': 'g',
    'qty.mass-capacity.unit.g.spoken': '{n, plural, one {Gramm} other {Gramm}}',
    'qty.mass-capacity.unit.kg': 'kg',
    'qty.mass-capacity.unit.kg.spoken': '{n, plural, one {Kilogramm} other {Kilogramm}}',
    'qty.mass-capacity.unit.t': 't',
    'qty.mass-capacity.unit.t.spoken': '{n, plural, one {Tonne} other {Tonnen}}',
    'qty.mass-capacity.unit.ml': 'ml',
    'qty.mass-capacity.unit.ml.spoken': '{n, plural, one {Milliliter} other {Milliliter}}',
    'qty.mass-capacity.unit.cl': 'cl',
    'qty.mass-capacity.unit.cl.spoken': '{n, plural, one {Zentiliter} other {Zentiliter}}',
    'qty.mass-capacity.unit.dl': 'dl',
    'qty.mass-capacity.unit.dl.spoken': '{n, plural, one {Deziliter} other {Deziliter}}',
    'qty.mass-capacity.unit.l': 'l',
    'qty.mass-capacity.unit.l.spoken': '{n, plural, one {Liter} other {Liter}}',
    'qty.mass-capacity.prompt.convert': 'Wandle {q} in {unit} um.',
    'qty.mass-capacity.prompt.split': 'Schreibe {q} in {big} und {small}.',
    'qty.mass-capacity.prompt.glasses':
      'Eine Flasche enthält {bottle}. Wie viele Gläser zu {glass} kannst du damit füllen?',
    'qty.mass-capacity.prompt.truck':
      'Ein Lastwagen darf {load} laden. Eine Kiste wiegt {crate}. Wie viele Kisten darf er höchstens laden?',
    'qty.mass-capacity.prompt.benchmark':
      '{family, select, mass {Was wiegt etwa {q}?} other {Was fasst etwa {q}?}}',
    'qty.mass-capacity.prompt.compare': 'Was ist mehr: {a} oder {b}?',
    'qty.mass-capacity.compare.more': '{x} ist mehr',
    'qty.mass-capacity.compare.same': 'Beides ist gleich viel',
    'qty.mass-capacity.prompt.add': 'Rechne {a} + {b}. Gib das Ergebnis in {unit} an.',
    'qty.mass-capacity.object.letter': 'Ein Brief',
    'qty.mass-capacity.object.chocolate': 'Eine Tafel Schoggi',
    'qty.mass-capacity.object.apple': 'Ein Apfel',
    'qty.mass-capacity.object.butter': 'Ein Stück Butter',
    'qty.mass-capacity.object.flour': 'Ein Paket Mehl',
    'qty.mass-capacity.object.melon': 'Eine Wassermelone',
    'qty.mass-capacity.object.bike': 'Ein Velo',
    'qty.mass-capacity.object.child': 'Ein Schulkind',
    'qty.mass-capacity.object.teaspoon': 'Ein Teelöffel',
    'qty.mass-capacity.object.glass': 'Ein Trinkglas',
    'qty.mass-capacity.object.bottle': 'Eine kleine PET-Flasche',
    'qty.mass-capacity.object.milk': 'Eine Milchpackung',
    'qty.mass-capacity.object.bucket': 'Ein Putzeimer',
    'qty.mass-capacity.object.bathtub': 'Eine Badewanne',
    'qty.mass-capacity.step.relation': 'Es gilt: {rel}.',
    'qty.mass-capacity.step.multiply':
      'Die kleinere Einheit braucht die grössere Zahl. Multipliziere mit {f}: {eq}',
    'qty.mass-capacity.step.divide':
      'Die grössere Einheit braucht die kleinere Zahl. Dividiere durch {f}: {eq}',
    'qty.mass-capacity.step.big-part': 'Wandle zuerst den grossen Teil um: {eq}.',
    'qty.mass-capacity.step.small-part': 'Wandle den kleinen Teil um: {eq}.',
    'qty.mass-capacity.step.add-parts': 'Zähle beide Teile zusammen: {x} + {y} = {z}.',
    'qty.mass-capacity.step.split': '{full} sind {whole}. Es bleiben {rest}.',
    'qty.mass-capacity.step.glasses-total':
      'Schreibe den Inhalt der Flasche in der Einheit des Glases: {eq}.',
    'qty.mass-capacity.step.glasses-divide':
      '{eq}. Du kannst {n, plural, one {# Glas} other {# Gläser}} füllen.',
    'qty.mass-capacity.step.truck-kg': 'Schreibe die Ladung in kg: {eq}.',
    'qty.mass-capacity.step.truck-kg.spoken': 'Schreibe die Ladung in Kilogramm: {eq}.',
    'qty.mass-capacity.step.truck-divide': '{eq}. Er darf {n} Kisten laden.',
    'qty.mass-capacity.step.benchmark':
      '{object} {family, select, mass {wiegt} other {fasst}} etwa {q}.',
    'qty.mass-capacity.step.benchmark-answer': 'Die Antwort ist: {object}.',
    'qty.mass-capacity.step.same-unit': 'Schreibe alles in {unit}.',
    'qty.mass-capacity.step.write': 'Umwandeln: {eq}.',
    'qty.mass-capacity.step.sum': 'Addiere: {x} + {y} = {z}.',
    'qty.mass-capacity.step.compare':
      '{rel, select, same {{x} und {y} sind gleich viel. Also ist {a} gleich viel wie {b}.} other {{x} ist mehr als {y}. Also ist {a} mehr als {b}.}}',
    'qty.mass-capacity.hint.relation': 'Denk daran: {rel}.',
    'qty.mass-capacity.hint.benchmark':
      '{family, select, mass {Stell dir vor, du hältst die Dinge in der Hand. Was ist schwer, was ist leicht?} other {Stell dir vor, wie viel in jedes Ding hineinpasst.}}',
    'qty.mass-capacity.hint.benchmark-known':
      '{family, select, mass {Ein Paket Mehl wiegt 1 kg, eine Tafel Schoggi 100 g.} other {Eine Milchpackung fasst 1 l, ein Trinkglas etwa 2 dl.}}',
    'qty.mass-capacity.hint.benchmark-known.spoken':
      '{family, select, mass {Ein Paket Mehl wiegt ein Kilogramm, eine Tafel Schoggi hundert Gramm.} other {Eine Milchpackung fasst einen Liter, ein Trinkglas etwa zwei Deziliter.}}',
    'qty.mass.units.hint': 'Kilo heisst tausend. Kleinere Einheit, grössere Zahl.',
    'qty.capacity.units.hint':
      'Von l zu dl, von dl zu cl und von cl zu ml ist jeder Schritt mal 10.',
    'qty.capacity.units.hint.spoken':
      'Von Liter zu Deziliter, von Deziliter zu Zentiliter und von Zentiliter zu Milliliter ist jeder Schritt mal 10.',
    'qty.mass.tonnes.hint': 'Bei t, kg, g und mg ist jeder Schritt mal 1000.',
    'qty.mass.tonnes.hint.spoken':
      'Bei Tonnen, Kilogramm, Gramm und Milligramm ist jeder Schritt mal 1000.',
    'qty.units.decimal.hint':
      'Schreibe die Zahl in die Einheitentabelle. Fülle leere Stellen mit 0.',
    'qty.mass.units.feedback.factor-hundred':
      'Bei kg und g ist der Schritt 1000, nicht 100. Kilo heisst tausend: {rel}.',
    'qty.mass.units.feedback.mixed-joined':
      'Die Zahlen nebeneinander zu schreiben geht nicht. Wandle die kg in g um und zähle die g dazu: 2 kg 50 g = 2000 g + 50 g = 2050 g.',
    'qty.mass.units.feedback.wrong-direction':
      'Andersherum: Ein kg ist schwerer als ein g, also braucht es weniger kg. Von g zu kg dividierst du, von kg zu g multiplizierst du.',
    'qty.capacity.units.feedback.dl-factor-hundred':
      'Zehn Gläser zu 1 dl füllen einen Liter: {rel}.',
    'qty.capacity.units.feedback.ml-factor-hundred':
      'Von l zu ml sind es drei Schritte zu 10: l, dl, cl, ml. Also gilt {rel}.',
    'qty.capacity.units.feedback.dl-ml-ten':
      'Zwischen dl und ml liegt noch cl. Das sind zwei Schritte zu 10: {rel}.',
    'qty.mass.tonnes.feedback.factor-hundred':
      'Bei den Gewichten ist jeder Schritt 1000, nicht 100: {rel}.',
    'qty.mass.tonnes.feedback.one-step':
      'Du hast nur einen Schritt gemacht. Es sind zwei Schritte zu 1000: {rel}.',
    'qty.units.decimal.feedback.digits-as-unit':
      'Die Ziffern nach dem Punkt sind nicht einfach die kleine Einheit. Schreibe die Zahl in die Einheitentabelle: {rel}.',
    'qty.units.decimal.feedback.zero-dropped':
      'Achte auf die Nullen nach dem Punkt. Weil {rel}, gehören {places, plural, one {# Stelle} other {# Stellen}} nach dem Punkt zur kleinen Einheit. Fülle leere Stellen mit 0.',
    'qty.units.decimal.feedback.dl-two-places':
      'Ein dl ist ein Zehntel Liter. Er steht an der ersten Stelle nach dem Punkt: 3 l 4 dl = 3.4 l.',
    'qty.mass.units.lesson.kilo':
      'Du kennst 1 km = 1000 m. Kilo heisst immer tausend: 1 kg = 1000 g. Ein Paket Mehl wiegt 1 kg, eine Tafel Schoggi 100 g. Zehn Tafeln wiegen so viel wie das Mehl.',
    'qty.mass.units.lesson.table':
      'In der Einheitentabelle hat g drei Spalten: Hunderter, Zehner und Einer. Bei 2 kg 50 g kommt die 2 unter kg und 50 in die Spalten der g. Die leere Spalte bekommt eine 0. In g gelesen: 2050 g.',
    'qty.capacity.units.lesson.glasses':
      'Ein kleines Glas fasst 1 dl. Zehn solche Gläser füllen eine Literflasche: 1 l = 10 dl. Auch weiter geht es in Zehnerschritten: 1 dl = 10 cl, 1 cl = 10 ml. Also ist 1 l = 1000 ml.',
    'qty.mass.tonnes.lesson.steps':
      'Bei den Gewichten ist jeder Schritt 1000: 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg. Schwere Lasten wie Lastwagen misst man in t, Medikamente in mg.',
    'qty.units.decimal.lesson.table':
      'Schreibe 2.5 kg in die Einheitentabelle: Die 2 kommt unter kg, die 5 in die nächste Spalte. Das sind die Hunderter der g. Fülle mit 0 auf und lies in g: 2.5 kg = 2500 g.',
    'qty.mass-capacity.summary.h-mass': 'Gewicht',
    'qty.mass-capacity.summary.mass-rule':
      'Bei t, kg, g und mg ist jeder Schritt 1000. Kilo heisst tausend, milli heisst ein Tausendstel.',
    'qty.mass-capacity.summary.mass-picture':
      'In der Einheitentabelle hat g drei Spalten: 2 kg 50 g = 2050 g.',
    'qty.mass-capacity.summary.h-capacity': 'Hohlmasse',
    'qty.mass-capacity.summary.capacity-rule':
      'Bei l, dl, cl und ml ist jeder Schritt 10. Also ist 1 l = 10 dl = 100 cl = 1000 ml.',
    'qty.mass-capacity.summary.capacity-picture':
      '1.25 l in der Einheitentabelle: 1 l 2 dl 5 cl = 1250 ml.',
    'qty.mass-capacity.summary.direction':
      'Kleinere Einheit, grössere Zahl: Von kg zu g multiplizierst du, von g zu kg dividierst du.',
    'qty.mass-capacity.summary.h-decimal': 'Dezimalzahlen und gemischte Angaben',
    'qty.mass-capacity.summary.decimal':
      'Nach dem Punkt gehören bei kg drei Stellen zu den g: 1 kg 50 g = 1.050 kg. Bei l ist die erste Stelle nach dem Punkt der dl: 3 l 4 dl = 3.4 l.',
    'qty.mass-capacity.summary.benchmarks':
      'Zum Schätzen: 1 l Milch, ein Glas 2 dl, eine kleine PET-Flasche 5 dl; 1 kg Mehl, 250 g Butter, 100 g Schoggi. 1 l Wasser wiegt etwa 1 kg.',
    'qty.mass-capacity.word.mass': 'Gewicht',
    'qty.mass-capacity.word.mass.meaning':
      'Wie schwer etwas ist. Man misst es in g, kg, t oder mg.',
    'qty.mass-capacity.word.scale': 'Waage',
    'qty.mass-capacity.word.scale.meaning': 'Damit wiegt man: Sie zeigt das Gewicht an.',
    'qty.mass-capacity.word.kilo': 'Kilo',
    'qty.mass-capacity.word.kilo.meaning': 'Heisst tausend: 1 kg = 1000 g, 1 km = 1000 m.',
    'qty.mass-capacity.word.milli': 'Milli',
    'qty.mass-capacity.word.milli.meaning':
      'Heisst ein Tausendstel: 1 mg ist ein Tausendstel g, 1 ml ein Tausendstel l.',
    'qty.mass-capacity.word.capacity': 'Hohlmass',
    'qty.mass-capacity.word.capacity.meaning':
      'Wie viel in ein Gefäss hineinpasst. Man misst es in l, dl, cl und ml.',
    'qty.mass-capacity.word.decilitre': 'Deziliter',
    'qty.mass-capacity.word.decilitre.meaning':
      'Ein Zehntel Liter. Ein kleines Glas fasst etwa 1 dl bis 2 dl.',
    'qty.mass-capacity.use.baking.who': 'Beim Backen zu Hause',
    'qty.mass-capacity.use.baking':
      'Für einen Zopf wägt ein Kind mit seinem Vater Mehl auf der Waage ab und misst Milch im Messbecher. Ein Rezept verlangt zum Beispiel 500 g Mehl und 3 dl Milch. Für zwei Zöpfe braucht es 1000 g = 1 kg Mehl und 6 dl Milch.',
    'qty.mass-capacity.use.baking.slider': 'Anzahl Zöpfe',
    'qty.mass-capacity.use.baking.flour': 'Mehl',
    'qty.mass-capacity.use.baking.milk': 'Milch',
    'qty.mass-capacity.use.trip.who': 'Vor der Schulreise',
    'qty.mass-capacity.use.trip':
      'Eine Schülerin packt ihren Rucksack: Die Wasserflasche mit 5 dl wiegt etwa 0.5 kg, das Picknick 350 g, der leere Rucksack 1.2 kg. Zusammen: 0.5 kg + 0.35 kg + 1.2 kg = 2.05 kg.',
    'qty.mass-capacity.use.cook.who': 'Koch EFZ',
    'qty.mass-capacity.use.cook':
      'Ein Rezept für eine Sauce ist für 10 Portionen und braucht 4 dl Rahm. Für 30 Portionen rechnet der Koch 3 · 4 dl = 12 dl = 1.2 l.',
    'qty.mass-capacity.use.cook.slider': 'Portionen',
    'qty.mass-capacity.use.cook.dl': 'Rahm in dl',
    'qty.mass-capacity.use.cook.l': 'Rahm in l',
    'qty.mass-capacity.use.pharmacy.who': 'Pharma-Assistentin EFZ',
    'qty.mass-capacity.use.pharmacy':
      'Eine Kundin fragt, wie viel Wirkstoff zwei Tabletten zu 500 mg enthalten. Die Pharma-Assistentin erklärt: 2 · 500 mg = 1000 mg = 1 g.',
  },
  'fr-CH': {
    'qty.mass-capacity.equals': '{x} = {y}',
    'qty.mass-capacity.equals.spoken': '{x} font {y}',
    'qty.mass-capacity.prompt.add.spoken': 'Calcule {a} plus {b}. Donne le résultat en {unit}.',
    'qty.mass-capacity.step.add-parts.spoken':
      'Additionne les deux parties : {x} plus {y} font {z}.',
    'qty.mass-capacity.step.sum.spoken': 'Additionne : {x} plus {y} font {z}.',
    'qty.mass-capacity.unit.mg': 'mg',
    'qty.mass-capacity.unit.mg.spoken': '{n, plural, one {milligramme} other {milligrammes}}',
    'qty.mass-capacity.unit.g': 'g',
    'qty.mass-capacity.unit.g.spoken': '{n, plural, one {gramme} other {grammes}}',
    'qty.mass-capacity.unit.kg': 'kg',
    'qty.mass-capacity.unit.kg.spoken': '{n, plural, one {kilogramme} other {kilogrammes}}',
    'qty.mass-capacity.unit.t': 't',
    'qty.mass-capacity.unit.t.spoken': '{n, plural, one {tonne} other {tonnes}}',
    'qty.mass-capacity.unit.ml': 'ml',
    'qty.mass-capacity.unit.ml.spoken': '{n, plural, one {millilitre} other {millilitres}}',
    'qty.mass-capacity.unit.cl': 'cl',
    'qty.mass-capacity.unit.cl.spoken': '{n, plural, one {centilitre} other {centilitres}}',
    'qty.mass-capacity.unit.dl': 'dl',
    'qty.mass-capacity.unit.dl.spoken': '{n, plural, one {décilitre} other {décilitres}}',
    'qty.mass-capacity.unit.l': 'l',
    'qty.mass-capacity.unit.l.spoken': '{n, plural, one {litre} other {litres}}',
    'qty.mass-capacity.prompt.convert': 'Convertis {q} en {unit}.',
    'qty.mass-capacity.prompt.split': 'Écris {q} en {big} et {small}.',
    'qty.mass-capacity.prompt.glasses':
      'Une bouteille contient {bottle}. Combien de verres de {glass} peux-tu remplir avec ?',
    'qty.mass-capacity.prompt.truck':
      'Un camion peut charger {load}. Une caisse pèse {crate}. Combien de caisses peut-il charger au plus ?',
    'qty.mass-capacity.prompt.benchmark':
      '{family, select, mass {Qu’est-ce qui pèse environ {q} ?} other {Qu’est-ce qui contient environ {q} ?}}',
    'qty.mass-capacity.prompt.compare': 'Qu’est-ce qui est plus : {a} ou {b} ?',
    'qty.mass-capacity.compare.more': '{x}, c’est plus',
    'qty.mass-capacity.compare.same': 'Les deux, c’est pareil',
    'qty.mass-capacity.prompt.add': 'Calcule {a} + {b}. Donne le résultat en {unit}.',
    'qty.mass-capacity.object.letter': 'Une lettre',
    'qty.mass-capacity.object.chocolate': 'Une tablette de chocolat',
    'qty.mass-capacity.object.apple': 'Une pomme',
    'qty.mass-capacity.object.butter': 'Une plaque de beurre',
    'qty.mass-capacity.object.flour': 'Un paquet de farine',
    'qty.mass-capacity.object.melon': 'Une pastèque',
    'qty.mass-capacity.object.bike': 'Un vélo',
    'qty.mass-capacity.object.child': 'Un écolier',
    'qty.mass-capacity.object.teaspoon': 'Une cuillère à café',
    'qty.mass-capacity.object.glass': 'Un verre',
    'qty.mass-capacity.object.bottle': 'Une petite bouteille en PET',
    'qty.mass-capacity.object.milk': 'Une brique de lait',
    'qty.mass-capacity.object.bucket': 'Un seau',
    'qty.mass-capacity.object.bathtub': 'Une baignoire',
    'qty.mass-capacity.step.relation': 'On a : {rel}.',
    'qty.mass-capacity.step.multiply':
      'L’unité plus petite demande le nombre plus grand. Multiplie par {f} : {eq}',
    'qty.mass-capacity.step.divide':
      'L’unité plus grande demande le nombre plus petit. Divise par {f} : {eq}',
    'qty.mass-capacity.step.big-part': 'Convertis d’abord la grande partie : {eq}.',
    'qty.mass-capacity.step.small-part': 'Convertis la petite partie : {eq}.',
    'qty.mass-capacity.step.add-parts': 'Additionne les deux parties : {x} + {y} = {z}.',
    'qty.mass-capacity.step.split': '{full} font {whole}. Il reste {rest}.',
    'qty.mass-capacity.step.glasses-total':
      'Écris le contenu de la bouteille dans l’unité du verre : {eq}.',
    'qty.mass-capacity.step.glasses-divide':
      '{eq}. Tu peux remplir {n, plural, one {# verre} other {# verres}}.',
    'qty.mass-capacity.step.truck-kg': 'Écris la charge en kg : {eq}.',
    'qty.mass-capacity.step.truck-kg.spoken': 'Écris la charge en kilogrammes : {eq}.',
    'qty.mass-capacity.step.truck-divide': '{eq}. Il peut charger {n} caisses.',
    'qty.mass-capacity.step.benchmark':
      '{object} {family, select, mass {pèse} other {contient}} environ {q}.',
    'qty.mass-capacity.step.benchmark-answer': 'La réponse est : {object}.',
    'qty.mass-capacity.step.same-unit': 'Écris tout en {unit}.',
    'qty.mass-capacity.step.write': 'Convertis : {eq}.',
    'qty.mass-capacity.step.sum': 'Additionne : {x} + {y} = {z}.',
    'qty.mass-capacity.step.compare':
      '{rel, select, same {{x} et {y}, c’est pareil. Donc {a}, c’est autant que {b}.} other {{x}, c’est plus que {y}. Donc {a}, c’est plus que {b}.}}',
    'qty.mass-capacity.hint.relation': 'Rappelle-toi : {rel}.',
    'qty.mass-capacity.hint.benchmark':
      '{family, select, mass {Imagine que tu tiens les objets dans ta main. Qu’est-ce qui est lourd, qu’est-ce qui est léger ?} other {Imagine combien entre dans chaque objet.}}',
    'qty.mass-capacity.hint.benchmark-known':
      '{family, select, mass {Un paquet de farine pèse 1 kg, une tablette de chocolat 100 g.} other {Une brique de lait contient 1 l, un verre environ 2 dl.}}',
    'qty.mass-capacity.hint.benchmark-known.spoken':
      '{family, select, mass {Un paquet de farine pèse un kilogramme, une tablette de chocolat cent grammes.} other {Une brique de lait contient un litre, un verre environ deux décilitres.}}',
    'qty.mass.units.hint': 'Kilo veut dire mille. Unité plus petite, nombre plus grand.',
    'qty.capacity.units.hint': 'De l à dl, de dl à cl et de cl à ml, chaque étape est fois 10.',
    'qty.capacity.units.hint.spoken':
      'Des litres aux décilitres, des décilitres aux centilitres et des centilitres aux millilitres, chaque étape est fois 10.',
    'qty.mass.tonnes.hint': 'Entre t, kg, g et mg, chaque étape est fois 1000.',
    'qty.mass.tonnes.hint.spoken':
      'Entre tonnes, kilogrammes, grammes et milligrammes, chaque étape est fois 1000.',
    'qty.units.decimal.hint':
      'Écris le nombre dans le tableau de conversion. Remplis les cases vides avec 0.',
    'qty.mass.units.feedback.factor-hundred':
      'Entre kg et g, l’étape est 1000, pas 100. Kilo veut dire mille : {rel}.',
    'qty.mass.units.feedback.mixed-joined':
      'On ne peut pas écrire les nombres l’un à côté de l’autre. Convertis les kg en g et ajoute les g : 2 kg 50 g = 2000 g + 50 g = 2050 g.',
    'qty.mass.units.feedback.wrong-direction':
      'C’est l’inverse : un kg est plus lourd qu’un g, il faut donc moins de kg. De g à kg, tu divises ; de kg à g, tu multiplies.',
    'qty.capacity.units.feedback.dl-factor-hundred':
      'Dix verres de 1 dl remplissent un litre : {rel}.',
    'qty.capacity.units.feedback.ml-factor-hundred':
      'De l à ml, il y a trois étapes de 10 : l, dl, cl, ml. Donc {rel}.',
    'qty.capacity.units.feedback.dl-ml-ten':
      'Entre dl et ml, il y a encore cl. Cela fait deux étapes de 10 : {rel}.',
    'qty.mass.tonnes.feedback.factor-hundred':
      'Pour les masses, chaque étape est 1000, pas 100 : {rel}.',
    'qty.mass.tonnes.feedback.one-step':
      'Tu n’as fait qu’une étape. Il y a deux étapes de 1000 : {rel}.',
    'qty.units.decimal.feedback.digits-as-unit':
      'Les chiffres après la virgule ne sont pas simplement la petite unité. Écris le nombre dans le tableau de conversion : {rel}.',
    'qty.units.decimal.feedback.zero-dropped':
      'Attention aux zéros après la virgule. Comme {rel}, {places, plural, one {# chiffre} other {# chiffres}} après la virgule appartiennent à la petite unité. Remplis les cases vides avec 0.',
    'qty.units.decimal.feedback.dl-two-places':
      'Un dl est un dixième de litre. Il est au premier rang après la virgule : 3 l 4 dl = 3,4 l.',
    'qty.mass.units.lesson.kilo':
      'Tu connais 1 km = 1000 m. Kilo veut toujours dire mille : 1 kg = 1000 g. Un paquet de farine pèse 1 kg, une tablette de chocolat 100 g. Dix tablettes pèsent autant que la farine.',
    'qty.mass.units.lesson.table':
      'Dans le tableau de conversion, g a trois colonnes : centaines, dizaines et unités. Pour 2 kg 50 g, le 2 va sous kg et 50 dans les colonnes des g. La colonne vide reçoit un 0. Lu en g : 2050 g.',
    'qty.capacity.units.lesson.glasses':
      'Un petit verre contient 1 dl. Dix verres comme lui remplissent une bouteille d’un litre : 1 l = 10 dl. Ensuite aussi, on avance par dix : 1 dl = 10 cl, 1 cl = 10 ml. Donc 1 l = 1000 ml.',
    'qty.mass.tonnes.lesson.steps':
      'Pour les masses, chaque étape est 1000 : 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg. Les charges lourdes comme les camions se mesurent en t, les médicaments en mg.',
    'qty.units.decimal.lesson.table':
      'Écris 2,5 kg dans le tableau de conversion : le 2 va sous kg, le 5 dans la colonne suivante. Ce sont les centaines des g. Complète avec des 0 et lis en g : 2,5 kg = 2500 g.',
    'qty.mass-capacity.summary.h-mass': 'Masse',
    'qty.mass-capacity.summary.mass-rule':
      'Entre t, kg, g et mg, chaque étape est 1000. Kilo veut dire mille, milli veut dire un millième.',
    'qty.mass-capacity.summary.mass-picture':
      'Dans le tableau de conversion, g a trois colonnes : 2 kg 50 g = 2050 g.',
    'qty.mass-capacity.summary.h-capacity': 'Capacités',
    'qty.mass-capacity.summary.capacity-rule':
      'Entre l, dl, cl et ml, chaque étape est 10. Donc 1 l = 10 dl = 100 cl = 1000 ml.',
    'qty.mass-capacity.summary.capacity-picture':
      '1,25 l dans le tableau de conversion : 1 l 2 dl 5 cl = 1250 ml.',
    'qty.mass-capacity.summary.direction':
      'Unité plus petite, nombre plus grand : de kg à g, tu multiplies ; de g à kg, tu divises.',
    'qty.mass-capacity.summary.h-decimal': 'Nombres décimaux et grandeurs mixtes',
    'qty.mass-capacity.summary.decimal':
      'Pour les kg, trois chiffres après la virgule appartiennent aux g : 1 kg 50 g = 1,050 kg. Pour les l, le premier chiffre après la virgule est le dl : 3 l 4 dl = 3,4 l.',
    'qty.mass-capacity.summary.benchmarks':
      'Pour estimer : 1 l de lait, un verre 2 dl, une petite bouteille en PET 5 dl ; 1 kg de farine, 250 g de beurre, 100 g de chocolat. 1 l d’eau pèse environ 1 kg.',
    'qty.mass-capacity.word.mass': 'masse, poids',
    'qty.mass-capacity.word.mass.meaning':
      'Combien quelque chose est lourd. On la mesure en g, kg, t ou mg.',
    'qty.mass-capacity.word.scale': 'balance',
    'qty.mass-capacity.word.scale.meaning': 'Elle sert à peser : elle indique la masse.',
    'qty.mass-capacity.word.kilo': 'kilo',
    'qty.mass-capacity.word.kilo.meaning': 'Veut dire mille : 1 kg = 1000 g, 1 km = 1000 m.',
    'qty.mass-capacity.word.milli': 'milli',
    'qty.mass-capacity.word.milli.meaning':
      'Veut dire un millième : 1 mg est un millième de g, 1 ml un millième de l.',
    'qty.mass-capacity.word.capacity': 'capacité',
    'qty.mass-capacity.word.capacity.meaning':
      'Combien entre dans un récipient. On la mesure en l, dl, cl et ml.',
    'qty.mass-capacity.word.decilitre': 'décilitre',
    'qty.mass-capacity.word.decilitre.meaning':
      'Un dixième de litre. Un petit verre contient environ 1 dl à 2 dl.',
    'qty.mass-capacity.use.baking.who': 'En pâtisserie à la maison',
    'qty.mass-capacity.use.baking':
      'Pour une tresse, un enfant pèse la farine sur la balance avec son père et mesure le lait dans un verre mesureur. Une recette demande par exemple 500 g de farine et 3 dl de lait. Pour deux tresses, il faut 1000 g = 1 kg de farine et 6 dl de lait.',
    'qty.mass-capacity.use.baking.slider': 'Nombre de tresses',
    'qty.mass-capacity.use.baking.flour': 'Farine',
    'qty.mass-capacity.use.baking.milk': 'Lait',
    'qty.mass-capacity.use.trip.who': 'Avant la course d’école',
    'qty.mass-capacity.use.trip':
      'Une élève prépare son sac à dos : la gourde de 5 dl pèse environ 0,5 kg, le pique-nique 350 g, le sac vide 1,2 kg. Ensemble : 0,5 kg + 0,35 kg + 1,2 kg = 2,05 kg.',
    'qty.mass-capacity.use.cook.who': 'Cuisinier CFC',
    'qty.mass-capacity.use.cook':
      'Une recette de sauce pour 10 portions demande 4 dl de crème. Pour 30 portions, le cuisinier calcule 3 · 4 dl = 12 dl = 1,2 l.',
    'qty.mass-capacity.use.cook.slider': 'Portions',
    'qty.mass-capacity.use.cook.dl': 'Crème en dl',
    'qty.mass-capacity.use.cook.l': 'Crème en l',
    'qty.mass-capacity.use.pharmacy.who': 'Assistante en pharmacie CFC',
    'qty.mass-capacity.use.pharmacy':
      'Une cliente demande combien de principe actif contiennent deux comprimés de 500 mg. L’assistante en pharmacie explique : 2 · 500 mg = 1000 mg = 1 g.',
  },
  'it-CH': {
    'qty.mass-capacity.equals': '{x} = {y}',
    'qty.mass-capacity.equals.spoken': '{x} sono {y}',
    'qty.mass-capacity.prompt.add.spoken': 'Calcola {a} più {b}. Dai il risultato in {unit}.',
    'qty.mass-capacity.step.add-parts.spoken': 'Somma le due parti: {x} più {y} fa {z}.',
    'qty.mass-capacity.step.sum.spoken': 'Somma: {x} più {y} fa {z}.',
    'qty.mass-capacity.unit.mg': 'mg',
    'qty.mass-capacity.unit.mg.spoken': '{n, plural, one {milligrammo} other {milligrammi}}',
    'qty.mass-capacity.unit.g': 'g',
    'qty.mass-capacity.unit.g.spoken': '{n, plural, one {grammo} other {grammi}}',
    'qty.mass-capacity.unit.kg': 'kg',
    'qty.mass-capacity.unit.kg.spoken': '{n, plural, one {chilogrammo} other {chilogrammi}}',
    'qty.mass-capacity.unit.t': 't',
    'qty.mass-capacity.unit.t.spoken': '{n, plural, one {tonnellata} other {tonnellate}}',
    'qty.mass-capacity.unit.ml': 'ml',
    'qty.mass-capacity.unit.ml.spoken': '{n, plural, one {millilitro} other {millilitri}}',
    'qty.mass-capacity.unit.cl': 'cl',
    'qty.mass-capacity.unit.cl.spoken': '{n, plural, one {centilitro} other {centilitri}}',
    'qty.mass-capacity.unit.dl': 'dl',
    'qty.mass-capacity.unit.dl.spoken': '{n, plural, one {decilitro} other {decilitri}}',
    'qty.mass-capacity.unit.l': 'l',
    'qty.mass-capacity.unit.l.spoken': '{n, plural, one {litro} other {litri}}',
    'qty.mass-capacity.prompt.convert': 'Converti {q} in {unit}.',
    'qty.mass-capacity.prompt.split': 'Scrivi {q} in {big} e {small}.',
    'qty.mass-capacity.prompt.glasses':
      'Una bottiglia contiene {bottle}. Quanti bicchieri da {glass} puoi riempire?',
    'qty.mass-capacity.prompt.truck':
      'Un camion può caricare {load}. Una cassa pesa {crate}. Quante casse può caricare al massimo?',
    'qty.mass-capacity.prompt.benchmark':
      '{family, select, mass {Che cosa pesa circa {q}?} other {Che cosa contiene circa {q}?}}',
    'qty.mass-capacity.prompt.compare': 'Che cosa è di più: {a} o {b}?',
    'qty.mass-capacity.compare.more': '{x} è di più',
    'qty.mass-capacity.compare.same': 'Sono uguali',
    'qty.mass-capacity.prompt.add': 'Calcola {a} + {b}. Dai il risultato in {unit}.',
    'qty.mass-capacity.object.letter': 'Una lettera',
    'qty.mass-capacity.object.chocolate': 'Una tavoletta di cioccolato',
    'qty.mass-capacity.object.apple': 'Una mela',
    'qty.mass-capacity.object.butter': 'Un panetto di burro',
    'qty.mass-capacity.object.flour': 'Un pacco di farina',
    'qty.mass-capacity.object.melon': 'Un’anguria',
    'qty.mass-capacity.object.bike': 'Una bicicletta',
    'qty.mass-capacity.object.child': 'Un allievo',
    'qty.mass-capacity.object.teaspoon': 'Un cucchiaino',
    'qty.mass-capacity.object.glass': 'Un bicchiere',
    'qty.mass-capacity.object.bottle': 'Una piccola bottiglia in PET',
    'qty.mass-capacity.object.milk': 'Un cartone di latte',
    'qty.mass-capacity.object.bucket': 'Un secchio',
    'qty.mass-capacity.object.bathtub': 'Una vasca da bagno',
    'qty.mass-capacity.step.relation': 'Vale: {rel}.',
    'qty.mass-capacity.step.multiply':
      'L’unità più piccola vuole il numero più grande. Moltiplica per {f}: {eq}',
    'qty.mass-capacity.step.divide':
      'L’unità più grande vuole il numero più piccolo. Dividi per {f}: {eq}',
    'qty.mass-capacity.step.big-part': 'Converti prima la parte grande: {eq}.',
    'qty.mass-capacity.step.small-part': 'Converti la parte piccola: {eq}.',
    'qty.mass-capacity.step.add-parts': 'Somma le due parti: {x} + {y} = {z}.',
    'qty.mass-capacity.step.split': '{full} sono {whole}. Restano {rest}.',
    'qty.mass-capacity.step.glasses-total':
      'Scrivi il contenuto della bottiglia nell’unità del bicchiere: {eq}.',
    'qty.mass-capacity.step.glasses-divide':
      '{eq}. Puoi riempire {n, plural, one {# bicchiere} other {# bicchieri}}.',
    'qty.mass-capacity.step.truck-kg': 'Scrivi il carico in kg: {eq}.',
    'qty.mass-capacity.step.truck-kg.spoken': 'Scrivi il carico in chilogrammi: {eq}.',
    'qty.mass-capacity.step.truck-divide': '{eq}. Può caricare {n} casse.',
    'qty.mass-capacity.step.benchmark':
      '{object} {family, select, mass {pesa} other {contiene}} circa {q}.',
    'qty.mass-capacity.step.benchmark-answer': 'La risposta è: {object}.',
    'qty.mass-capacity.step.same-unit': 'Scrivi tutto in {unit}.',
    'qty.mass-capacity.step.write': 'Converti: {eq}.',
    'qty.mass-capacity.step.sum': 'Somma: {x} + {y} = {z}.',
    'qty.mass-capacity.step.compare':
      '{rel, select, same {{x} e {y} sono uguali. Quindi {a} è quanto {b}.} other {{x} è più di {y}. Quindi {a} è più di {b}.}}',
    'qty.mass-capacity.hint.relation': 'Ricorda: {rel}.',
    'qty.mass-capacity.hint.benchmark':
      '{family, select, mass {Immagina di tenere le cose in mano. Che cosa è pesante, che cosa è leggero?} other {Immagina quanto entra in ogni cosa.}}',
    'qty.mass-capacity.hint.benchmark-known':
      '{family, select, mass {Un pacco di farina pesa 1 kg, una tavoletta di cioccolato 100 g.} other {Un cartone di latte contiene 1 l, un bicchiere circa 2 dl.}}',
    'qty.mass-capacity.hint.benchmark-known.spoken':
      '{family, select, mass {Un pacco di farina pesa un chilogrammo, una tavoletta di cioccolato cento grammi.} other {Un cartone di latte contiene un litro, un bicchiere circa due decilitri.}}',
    'qty.mass.units.hint': 'Chilo vuol dire mille. Unità più piccola, numero più grande.',
    'qty.capacity.units.hint': 'Da l a dl, da dl a cl e da cl a ml ogni passaggio è per 10.',
    'qty.capacity.units.hint.spoken':
      'Da litri a decilitri, da decilitri a centilitri e da centilitri a millilitri ogni passaggio è per 10.',
    'qty.mass.tonnes.hint': 'Tra t, kg, g e mg ogni passaggio è per 1000.',
    'qty.mass.tonnes.hint.spoken':
      'Tra tonnellate, chilogrammi, grammi e milligrammi ogni passaggio è per 1000.',
    'qty.units.decimal.hint':
      'Scrivi il numero nella tabella di conversione. Riempi le caselle vuote con 0.',
    'qty.mass.units.feedback.factor-hundred':
      'Tra kg e g il passaggio è 1000, non 100. Chilo vuol dire mille: {rel}.',
    'qty.mass.units.feedback.mixed-joined':
      'Non puoi scrivere i numeri uno accanto all’altro. Converti i kg in g e aggiungi i g: 2 kg 50 g = 2000 g + 50 g = 2050 g.',
    'qty.mass.units.feedback.wrong-direction':
      'Al contrario: un kg è più pesante di un g, quindi servono meno kg. Da g a kg dividi, da kg a g moltiplichi.',
    'qty.capacity.units.feedback.dl-factor-hundred':
      'Dieci bicchieri da 1 dl riempiono un litro: {rel}.',
    'qty.capacity.units.feedback.ml-factor-hundred':
      'Da l a ml ci sono tre passaggi da 10: l, dl, cl, ml. Quindi vale {rel}.',
    'qty.capacity.units.feedback.dl-ml-ten':
      'Tra dl e ml c’è ancora cl. Sono due passaggi da 10: {rel}.',
    'qty.mass.tonnes.feedback.factor-hundred': 'Per i pesi ogni passaggio è 1000, non 100: {rel}.',
    'qty.mass.tonnes.feedback.one-step':
      'Hai fatto un solo passaggio. Sono due passaggi da 1000: {rel}.',
    'qty.units.decimal.feedback.digits-as-unit':
      'Le cifre dopo la virgola non sono semplicemente l’unità piccola. Scrivi il numero nella tabella di conversione: {rel}.',
    'qty.units.decimal.feedback.zero-dropped':
      'Attenzione agli zeri dopo la virgola. Poiché {rel}, {places, plural, one {# cifra} other {# cifre}} dopo la virgola appartengono all’unità piccola. Riempi le caselle vuote con 0.',
    'qty.units.decimal.feedback.dl-two-places':
      'Un dl è un decimo di litro. Sta al primo posto dopo la virgola: 3 l 4 dl = 3,4 l.',
    'qty.mass.units.lesson.kilo':
      'Conosci 1 km = 1000 m. Chilo vuol dire sempre mille: 1 kg = 1000 g. Un pacco di farina pesa 1 kg, una tavoletta di cioccolato 100 g. Dieci tavolette pesano quanto la farina.',
    'qty.mass.units.lesson.table':
      'Nella tabella di conversione g ha tre colonne: centinaia, decine e unità. Per 2 kg 50 g il 2 va sotto kg e 50 nelle colonne dei g. La colonna vuota riceve uno 0. Letto in g: 2050 g.',
    'qty.capacity.units.lesson.glasses':
      'Un bicchiere piccolo contiene 1 dl. Dieci bicchieri così riempiono una bottiglia da un litro: 1 l = 10 dl. Anche dopo si va di dieci in dieci: 1 dl = 10 cl, 1 cl = 10 ml. Quindi 1 l = 1000 ml.',
    'qty.mass.tonnes.lesson.steps':
      'Per i pesi ogni passaggio è 1000: 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg. I carichi pesanti come i camion si misurano in t, i medicamenti in mg.',
    'qty.units.decimal.lesson.table':
      'Scrivi 2,5 kg nella tabella di conversione: il 2 va sotto kg, il 5 nella colonna successiva. Sono le centinaia dei g. Completa con 0 e leggi in g: 2,5 kg = 2500 g.',
    'qty.mass-capacity.summary.h-mass': 'Peso',
    'qty.mass-capacity.summary.mass-rule':
      'Tra t, kg, g e mg ogni passaggio è 1000. Chilo vuol dire mille, milli vuol dire un millesimo.',
    'qty.mass-capacity.summary.mass-picture':
      'Nella tabella di conversione g ha tre colonne: 2 kg 50 g = 2050 g.',
    'qty.mass-capacity.summary.h-capacity': 'Capacità',
    'qty.mass-capacity.summary.capacity-rule':
      'Tra l, dl, cl e ml ogni passaggio è 10. Quindi 1 l = 10 dl = 100 cl = 1000 ml.',
    'qty.mass-capacity.summary.capacity-picture':
      '1,25 l nella tabella di conversione: 1 l 2 dl 5 cl = 1250 ml.',
    'qty.mass-capacity.summary.direction':
      'Unità più piccola, numero più grande: da kg a g moltiplichi, da g a kg dividi.',
    'qty.mass-capacity.summary.h-decimal': 'Numeri decimali e misure miste',
    'qty.mass-capacity.summary.decimal':
      'Con i kg, tre cifre dopo la virgola appartengono ai g: 1 kg 50 g = 1,050 kg. Con i l, la prima cifra dopo la virgola è il dl: 3 l 4 dl = 3,4 l.',
    'qty.mass-capacity.summary.benchmarks':
      'Per stimare: 1 l di latte, un bicchiere 2 dl, una piccola bottiglia in PET 5 dl; 1 kg di farina, 250 g di burro, 100 g di cioccolato. 1 l d’acqua pesa circa 1 kg.',
    'qty.mass-capacity.word.mass': 'peso, massa',
    'qty.mass-capacity.word.mass.meaning': 'Quanto è pesante una cosa. Si misura in g, kg, t o mg.',
    'qty.mass-capacity.word.scale': 'bilancia',
    'qty.mass-capacity.word.scale.meaning': 'Serve a pesare: mostra il peso.',
    'qty.mass-capacity.word.kilo': 'chilo',
    'qty.mass-capacity.word.kilo.meaning': 'Vuol dire mille: 1 kg = 1000 g, 1 km = 1000 m.',
    'qty.mass-capacity.word.milli': 'milli',
    'qty.mass-capacity.word.milli.meaning':
      'Vuol dire un millesimo: 1 mg è un millesimo di g, 1 ml un millesimo di l.',
    'qty.mass-capacity.word.capacity': 'capacità',
    'qty.mass-capacity.word.capacity.meaning':
      'Quanto entra in un recipiente. Si misura in l, dl, cl e ml.',
    'qty.mass-capacity.word.decilitre': 'decilitro',
    'qty.mass-capacity.word.decilitre.meaning':
      'Un decimo di litro. Un bicchiere piccolo contiene da 1 dl a 2 dl circa.',
    'qty.mass-capacity.use.baking.who': 'Cuocere a casa',
    'qty.mass-capacity.use.baking':
      'Per una treccia, un bambino pesa la farina sulla bilancia con suo padre e misura il latte nel misurino. Una ricetta chiede per esempio 500 g di farina e 3 dl di latte. Per due trecce servono 1000 g = 1 kg di farina e 6 dl di latte.',
    'qty.mass-capacity.use.baking.slider': 'Numero di trecce',
    'qty.mass-capacity.use.baking.flour': 'Farina',
    'qty.mass-capacity.use.baking.milk': 'Latte',
    'qty.mass-capacity.use.trip.who': 'Prima della gita scolastica',
    'qty.mass-capacity.use.trip':
      'Un’allieva prepara lo zaino: la borraccia da 5 dl pesa circa 0,5 kg, il picnic 350 g, lo zaino vuoto 1,2 kg. Insieme: 0,5 kg + 0,35 kg + 1,2 kg = 2,05 kg.',
    'qty.mass-capacity.use.cook.who': 'Cuoco AFC',
    'qty.mass-capacity.use.cook':
      'Una ricetta per una salsa è per 10 porzioni e chiede 4 dl di panna. Per 30 porzioni il cuoco calcola 3 · 4 dl = 12 dl = 1,2 l.',
    'qty.mass-capacity.use.cook.slider': 'Porzioni',
    'qty.mass-capacity.use.cook.dl': 'Panna in dl',
    'qty.mass-capacity.use.cook.l': 'Panna in l',
    'qty.mass-capacity.use.pharmacy.who': 'Assistente di farmacia AFC',
    'qty.mass-capacity.use.pharmacy':
      'Una cliente chiede quanto principio attivo contengono due compresse da 500 mg. L’assistente di farmacia spiega: 2 · 500 mg = 1000 mg = 1 g.',
  },
  en: {
    'qty.mass-capacity.equals': '{x} = {y}',
    'qty.mass-capacity.equals.spoken': '{x} is {y}',
    'qty.mass-capacity.prompt.add.spoken': 'Work out {a} plus {b}. Give the result in {unit}.',
    'qty.mass-capacity.step.add-parts.spoken': 'Add both parts: {x} plus {y} makes {z}.',
    'qty.mass-capacity.step.sum.spoken': 'Add: {x} plus {y} makes {z}.',
    'qty.mass-capacity.unit.mg': 'mg',
    'qty.mass-capacity.unit.mg.spoken': '{n, plural, one {milligram} other {milligrams}}',
    'qty.mass-capacity.unit.g': 'g',
    'qty.mass-capacity.unit.g.spoken': '{n, plural, one {gram} other {grams}}',
    'qty.mass-capacity.unit.kg': 'kg',
    'qty.mass-capacity.unit.kg.spoken': '{n, plural, one {kilogram} other {kilograms}}',
    'qty.mass-capacity.unit.t': 't',
    'qty.mass-capacity.unit.t.spoken': '{n, plural, one {tonne} other {tonnes}}',
    'qty.mass-capacity.unit.ml': 'ml',
    'qty.mass-capacity.unit.ml.spoken': '{n, plural, one {millilitre} other {millilitres}}',
    'qty.mass-capacity.unit.cl': 'cl',
    'qty.mass-capacity.unit.cl.spoken': '{n, plural, one {centilitre} other {centilitres}}',
    'qty.mass-capacity.unit.dl': 'dl',
    'qty.mass-capacity.unit.dl.spoken': '{n, plural, one {decilitre} other {decilitres}}',
    'qty.mass-capacity.unit.l': 'l',
    'qty.mass-capacity.unit.l.spoken': '{n, plural, one {litre} other {litres}}',
    'qty.mass-capacity.prompt.convert': 'Convert {q} to {unit}.',
    'qty.mass-capacity.prompt.split': 'Write {q} in {big} and {small}.',
    'qty.mass-capacity.prompt.glasses':
      'A bottle holds {bottle}. How many glasses of {glass} can you fill with it?',
    'qty.mass-capacity.prompt.truck':
      'A truck may carry {load}. One crate weighs {crate}. How many crates can it carry at most?',
    'qty.mass-capacity.prompt.benchmark':
      '{family, select, mass {What weighs about {q}?} other {What holds about {q}?}}',
    'qty.mass-capacity.prompt.compare': 'Which is more: {a} or {b}?',
    'qty.mass-capacity.compare.more': '{x} is more',
    'qty.mass-capacity.compare.same': 'Both are the same',
    'qty.mass-capacity.prompt.add': 'Work out {a} + {b}. Give the result in {unit}.',
    'qty.mass-capacity.object.letter': 'A letter',
    'qty.mass-capacity.object.chocolate': 'A bar of chocolate',
    'qty.mass-capacity.object.apple': 'An apple',
    'qty.mass-capacity.object.butter': 'A pack of butter',
    'qty.mass-capacity.object.flour': 'A bag of flour',
    'qty.mass-capacity.object.melon': 'A watermelon',
    'qty.mass-capacity.object.bike': 'A bike',
    'qty.mass-capacity.object.child': 'A school child',
    'qty.mass-capacity.object.teaspoon': 'A teaspoon',
    'qty.mass-capacity.object.glass': 'A drinking glass',
    'qty.mass-capacity.object.bottle': 'A small plastic bottle',
    'qty.mass-capacity.object.milk': 'A carton of milk',
    'qty.mass-capacity.object.bucket': 'A bucket',
    'qty.mass-capacity.object.bathtub': 'A bathtub',
    'qty.mass-capacity.step.relation': 'Remember: {rel}.',
    'qty.mass-capacity.step.multiply':
      'The smaller unit needs the larger number. Multiply by {f}: {eq}',
    'qty.mass-capacity.step.divide':
      'The larger unit needs the smaller number. Divide by {f}: {eq}',
    'qty.mass-capacity.step.big-part': 'First convert the large part: {eq}.',
    'qty.mass-capacity.step.small-part': 'Convert the small part: {eq}.',
    'qty.mass-capacity.step.add-parts': 'Add both parts: {x} + {y} = {z}.',
    'qty.mass-capacity.step.split': '{full} make {whole}. {rest} are left over.',
    'qty.mass-capacity.step.glasses-total': 'Write the bottle in the unit of the glass: {eq}.',
    'qty.mass-capacity.step.glasses-divide':
      '{eq}. You can fill {n, plural, one {# glass} other {# glasses}}.',
    'qty.mass-capacity.step.truck-kg': 'Write the load in kg: {eq}.',
    'qty.mass-capacity.step.truck-kg.spoken': 'Write the load in kilograms: {eq}.',
    'qty.mass-capacity.step.truck-divide': '{eq}. It can carry {n} crates.',
    'qty.mass-capacity.step.benchmark':
      '{object} {family, select, mass {weighs} other {holds}} about {q}.',
    'qty.mass-capacity.step.benchmark-answer': 'So the answer is: {object}.',
    'qty.mass-capacity.step.same-unit': 'Write everything in {unit}.',
    'qty.mass-capacity.step.write': 'Convert: {eq}.',
    'qty.mass-capacity.step.sum': 'Add: {x} + {y} = {z}.',
    'qty.mass-capacity.step.compare':
      '{rel, select, same {{x} and {y} are the same. So {a} is as much as {b}.} other {{x} is more than {y}. So {a} is more than {b}.}}',
    'qty.mass-capacity.hint.relation': 'Remember: {rel}.',
    'qty.mass-capacity.hint.benchmark':
      '{family, select, mass {Imagine holding each thing in your hand. Which is heavy, which is light?} other {Imagine how much fits into each thing.}}',
    'qty.mass-capacity.hint.benchmark-known':
      '{family, select, mass {A bag of flour weighs 1 kg, a bar of chocolate 100 g.} other {A carton of milk holds 1 l, a drinking glass about 2 dl.}}',
    'qty.mass-capacity.hint.benchmark-known.spoken':
      '{family, select, mass {A bag of flour weighs one kilogram, a bar of chocolate a hundred grams.} other {A carton of milk holds one litre, a drinking glass about two decilitres.}}',
    'qty.mass.units.hint': 'Kilo means thousand. Smaller unit, larger number.',
    'qty.capacity.units.hint':
      'From l to dl, from dl to cl and from cl to ml, every step is times 10.',
    'qty.capacity.units.hint.spoken':
      'From litres to decilitres, from decilitres to centilitres and from centilitres to millilitres, every step is times 10.',
    'qty.mass.tonnes.hint': 'Between t, kg, g and mg, every step is times 1000.',
    'qty.mass.tonnes.hint.spoken':
      'Between tonnes, kilograms, grams and milligrams, every step is times 1000.',
    'qty.units.decimal.hint': 'Write the number into the unit table. Fill empty places with 0.',
    'qty.mass.units.feedback.factor-hundred':
      'Between kg and g the step is 1000, not 100. Kilo means thousand: {rel}.',
    'qty.mass.units.feedback.mixed-joined':
      'You cannot just write the numbers side by side. Convert the kg into g and add the g: 2 kg 50 g = 2000 g + 50 g = 2050 g.',
    'qty.mass.units.feedback.wrong-direction':
      'The other way round: a kg is heavier than a g, so you need fewer kg. From g to kg you divide, from kg to g you multiply.',
    'qty.capacity.units.feedback.dl-factor-hundred': 'Ten glasses of 1 dl fill a litre: {rel}.',
    'qty.capacity.units.feedback.ml-factor-hundred':
      'From l to ml there are three steps of 10: l, dl, cl, ml. So {rel}.',
    'qty.capacity.units.feedback.dl-ml-ten':
      'Between dl and ml there is still cl. That makes two steps of 10: {rel}.',
    'qty.mass.tonnes.feedback.factor-hundred': 'For mass every step is 1000, not 100: {rel}.',
    'qty.mass.tonnes.feedback.one-step':
      'You made only one step. There are two steps of 1000: {rel}.',
    'qty.units.decimal.feedback.digits-as-unit':
      'The digits after the point are not simply the small unit. Write the number into the unit table: {rel}.',
    'qty.units.decimal.feedback.zero-dropped':
      'Watch the zeros after the point. Because {rel}, {places, plural, one {# place} other {# places}} after the point belong to the small unit. Fill empty places with 0.',
    'qty.units.decimal.feedback.dl-two-places':
      'A dl is a tenth of a litre. It goes in the first place after the point: 3 l 4 dl = 3.4 l.',
    'qty.mass.units.lesson.kilo':
      'You know 1 km = 1000 m. Kilo always means thousand: 1 kg = 1000 g. A bag of flour weighs 1 kg, a bar of chocolate 100 g. Ten bars weigh as much as the flour.',
    'qty.mass.units.lesson.table':
      'In the unit table, g has three columns: hundreds, tens and ones. For 2 kg 50 g, the 2 goes under kg and 50 into the g columns. The empty column gets a 0. Read in g: 2050 g.',
    'qty.capacity.units.lesson.glasses':
      'A small glass holds 1 dl. Ten such glasses fill a litre bottle: 1 l = 10 dl. It goes on in steps of ten: 1 dl = 10 cl, 1 cl = 10 ml. So 1 l = 1000 ml.',
    'qty.mass.tonnes.lesson.steps':
      'For mass every step is 1000: 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg. Heavy loads such as trucks are measured in t, medicines in mg.',
    'qty.units.decimal.lesson.table':
      'Write 2.5 kg into the unit table: the 2 goes under kg, the 5 into the next column. Those are the hundreds of g. Fill up with 0 and read in g: 2.5 kg = 2500 g.',
    'qty.mass-capacity.summary.h-mass': 'Mass',
    'qty.mass-capacity.summary.mass-rule':
      'Between t, kg, g and mg every step is 1000. Kilo means thousand, milli means a thousandth.',
    'qty.mass-capacity.summary.mass-picture':
      'In the unit table g has three columns: 2 kg 50 g = 2050 g.',
    'qty.mass-capacity.summary.h-capacity': 'Capacity',
    'qty.mass-capacity.summary.capacity-rule':
      'Between l, dl, cl and ml every step is 10. So 1 l = 10 dl = 100 cl = 1000 ml.',
    'qty.mass-capacity.summary.capacity-picture':
      '1.25 l in the unit table: 1 l 2 dl 5 cl = 1250 ml.',
    'qty.mass-capacity.summary.direction':
      'Smaller unit, larger number: from kg to g you multiply, from g to kg you divide.',
    'qty.mass-capacity.summary.h-decimal': 'Decimals and mixed amounts',
    'qty.mass-capacity.summary.decimal':
      'After the point, three places belong to g: 1 kg 50 g = 1.050 kg. For l, the first place after the point is the dl: 3 l 4 dl = 3.4 l.',
    'qty.mass-capacity.summary.benchmarks':
      'For estimating: 1 l of milk, a glass 2 dl, a small plastic bottle 5 dl; 1 kg of flour, 250 g of butter, 100 g of chocolate. 1 l of water weighs about 1 kg.',
    'qty.mass-capacity.word.mass': 'mass, weight',
    'qty.mass-capacity.word.mass.meaning':
      'How heavy something is. It is measured in g, kg, t or mg.',
    'qty.mass-capacity.word.scale': 'scale',
    'qty.mass-capacity.word.scale.meaning': 'You weigh with it: it shows the mass.',
    'qty.mass-capacity.word.kilo': 'kilo',
    'qty.mass-capacity.word.kilo.meaning': 'Means thousand: 1 kg = 1000 g, 1 km = 1000 m.',
    'qty.mass-capacity.word.milli': 'milli',
    'qty.mass-capacity.word.milli.meaning':
      'Means a thousandth: 1 mg is a thousandth of a g, 1 ml a thousandth of a l.',
    'qty.mass-capacity.word.capacity': 'capacity',
    'qty.mass-capacity.word.capacity.meaning':
      'How much fits into a container. It is measured in l, dl, cl and ml.',
    'qty.mass-capacity.word.decilitre': 'decilitre',
    'qty.mass-capacity.word.decilitre.meaning':
      'A tenth of a litre. A small glass holds about 1 dl to 2 dl.',
    'qty.mass-capacity.use.baking.who': 'Baking at home',
    'qty.mass-capacity.use.baking':
      'For a plaited loaf, a child weighs flour on the scale with a parent and measures milk in a measuring jug. A recipe asks, for example, for 500 g of flour and 3 dl of milk. Two loaves need 1000 g = 1 kg of flour and 6 dl of milk.',
    'qty.mass-capacity.use.baking.slider': 'Number of loaves',
    'qty.mass-capacity.use.baking.flour': 'Flour',
    'qty.mass-capacity.use.baking.milk': 'Milk',
    'qty.mass-capacity.use.trip.who': 'Before the school trip',
    'qty.mass-capacity.use.trip':
      'A pupil packs her rucksack: the water bottle with 5 dl weighs about 0.5 kg, the picnic 350 g, the empty rucksack 1.2 kg. Together: 0.5 kg + 0.35 kg + 1.2 kg = 2.05 kg.',
    'qty.mass-capacity.use.cook.who': 'Cook (EFZ)',
    'qty.mass-capacity.use.cook':
      'A sauce recipe for 10 servings needs 4 dl of cream. For 30 servings the cook works out 3 · 4 dl = 12 dl = 1.2 l.',
    'qty.mass-capacity.use.cook.slider': 'Servings',
    'qty.mass-capacity.use.cook.dl': 'Cream in dl',
    'qty.mass-capacity.use.cook.l': 'Cream in l',
    'qty.mass-capacity.use.pharmacy.who': 'Pharmacy assistant (EFZ)',
    'qty.mass-capacity.use.pharmacy':
      'A customer asks how much active substance two tablets of 500 mg contain. The pharmacy assistant explains: 2 · 500 mg = 1000 mg = 1 g.',
  },
  rm: {
    'qty.mass-capacity.equals': '{x} = {y}',
    'qty.mass-capacity.equals.spoken': '{x} èn {y}',
    'qty.mass-capacity.prompt.add.spoken': 'Quinta {a} plus {b}. Scriva il resultat en {unit}.',
    'qty.mass-capacity.step.add-parts.spoken':
      'Dumbra ensemen omaduas parts: {x} plus {y} dat {z}.',
    'qty.mass-capacity.step.sum.spoken': 'Adda: {x} plus {y} dat {z}.',
    'qty.mass-capacity.unit.mg': 'mg',
    'qty.mass-capacity.unit.mg.spoken': '{n, plural, one {milligram} other {milligrams}}',
    'qty.mass-capacity.unit.g': 'g',
    'qty.mass-capacity.unit.g.spoken': '{n, plural, one {gram} other {grams}}',
    'qty.mass-capacity.unit.kg': 'kg',
    'qty.mass-capacity.unit.kg.spoken': '{n, plural, one {kilogram} other {kilograms}}',
    'qty.mass-capacity.unit.t': 't',
    'qty.mass-capacity.unit.t.spoken': '{n, plural, one {tonna} other {tonnas}}',
    'qty.mass-capacity.unit.ml': 'ml',
    'qty.mass-capacity.unit.ml.spoken': '{n, plural, one {milliliter} other {milliliters}}',
    'qty.mass-capacity.unit.cl': 'cl',
    'qty.mass-capacity.unit.cl.spoken': '{n, plural, one {centiliter} other {centiliters}}',
    'qty.mass-capacity.unit.dl': 'dl',
    'qty.mass-capacity.unit.dl.spoken': '{n, plural, one {deciliter} other {deciliters}}',
    'qty.mass-capacity.unit.l': 'l',
    'qty.mass-capacity.unit.l.spoken': '{n, plural, one {liter} other {liters}}',
    'qty.mass-capacity.prompt.convert': 'Convertescha {q} en {unit}.',
    'qty.mass-capacity.prompt.split': 'Scriva {q} en {big} e {small}.',
    'qty.mass-capacity.prompt.glasses':
      'Ina buttiglia cuntegna {bottle}. Quants magials da {glass} pos ti emplenir cun quai?',
    'qty.mass-capacity.prompt.truck':
      'In camiun dastga chargiar {load}. Ina chascha pesa {crate}. Quantas chaschas dastga el chargiar il pli?',
    'qty.mass-capacity.prompt.benchmark':
      '{family, select, mass {Tge pesa var {q}?} other {Tge cuntegna var {q}?}}',
    'qty.mass-capacity.prompt.compare': 'Tge è dapli: {a} u {b}?',
    'qty.mass-capacity.compare.more': '{x} è dapli',
    'qty.mass-capacity.compare.same': 'Omadus èn tuttina bler',
    'qty.mass-capacity.prompt.add': 'Quinta {a} + {b}. Scriva il resultat en {unit}.',
    'qty.mass-capacity.object.letter': 'Ina brev',
    'qty.mass-capacity.object.chocolate': 'Ina tavla chocolada',
    'qty.mass-capacity.object.apple': 'In mail',
    'qty.mass-capacity.object.butter': 'In toc paintg',
    'qty.mass-capacity.object.flour': 'In pachet farina',
    'qty.mass-capacity.object.melon': 'Ina melona d’aua',
    'qty.mass-capacity.object.bike': 'In velo',
    'qty.mass-capacity.object.child': 'In scolar',
    'qty.mass-capacity.object.teaspoon': 'In tschadun da té',
    'qty.mass-capacity.object.glass': 'In magiel',
    'qty.mass-capacity.object.bottle': 'Ina pitschna buttiglia da PET',
    'qty.mass-capacity.object.milk': 'In pachet latg',
    'qty.mass-capacity.object.bucket': 'Ina sadella',
    'qty.mass-capacity.object.bathtub': 'Ina bognera',
    'qty.mass-capacity.step.relation': 'I vala: {rel}.',
    'qty.mass-capacity.step.multiply':
      'L’unitad pli pitschna dovra il dumber pli grond. Multiplitgescha cun {f}: {eq}',
    'qty.mass-capacity.step.divide':
      'L’unitad pli gronda dovra il dumber pli pitschen. Divida tras {f}: {eq}',
    'qty.mass-capacity.step.big-part': 'Convertescha l’emprim la part gronda: {eq}.',
    'qty.mass-capacity.step.small-part': 'Convertescha la part pitschna: {eq}.',
    'qty.mass-capacity.step.add-parts': 'Dumbra ensemen omaduas parts: {x} + {y} = {z}.',
    'qty.mass-capacity.step.split': '{full} èn {whole}. I restan {rest}.',
    'qty.mass-capacity.step.glasses-total':
      'Scriva il cuntegn da la buttiglia en l’unitad dal magiel: {eq}.',
    'qty.mass-capacity.step.glasses-divide':
      '{eq}. Ti pos emplenir {n, plural, one {# magiel} other {# magials}}.',
    'qty.mass-capacity.step.truck-kg': 'Scriva la chargia en kg: {eq}.',
    'qty.mass-capacity.step.truck-kg.spoken': 'Scriva la chargia en kilograms: {eq}.',
    'qty.mass-capacity.step.truck-divide': '{eq}. El dastga chargiar {n} chaschas.',
    'qty.mass-capacity.step.benchmark':
      '{object} {family, select, mass {pesa} other {cuntegna}} var {q}.',
    'qty.mass-capacity.step.benchmark-answer': 'La resposta è: {object}.',
    'qty.mass-capacity.step.same-unit': 'Scriva tut en {unit}.',
    'qty.mass-capacity.step.write': 'Convertescha: {eq}.',
    'qty.mass-capacity.step.sum': 'Adda: {x} + {y} = {z}.',
    'qty.mass-capacity.step.compare':
      '{rel, select, same {{x} e {y} èn tuttina bler. Pia è {a} tuttina bler sco {b}.} other {{x} è dapli che {y}. Pia è {a} dapli che {b}.}}',
    'qty.mass-capacity.hint.relation': 'Pensa: {rel}.',
    'qty.mass-capacity.hint.benchmark':
      '{family, select, mass {Fa endament che ti tegnas las chaussas en maun. Tge è grev, tge è lev?} other {Fa endament quant che va en mintga chaussa.}}',
    'qty.mass-capacity.hint.benchmark-known':
      '{family, select, mass {In pachet farina pesa 1 kg, ina tavla chocolada 100 g.} other {In pachet latg cuntegna 1 l, in magiel var 2 dl.}}',
    'qty.mass-capacity.hint.benchmark-known.spoken':
      '{family, select, mass {In pachet farina pesa in kilogram, ina tavla chocolada tschient grams.} other {In pachet latg cuntegna in liter, in magiel var dus deciliters.}}',
    'qty.mass.units.hint': 'Kilo vul dir milli. Unitad pli pitschna, dumber pli grond.',
    'qty.capacity.units.hint': 'Da l a dl, da dl a cl e da cl a ml è mintga pass giada 10.',
    'qty.capacity.units.hint.spoken':
      'Da liters a deciliters, da deciliters a centiliters e da centiliters a milliliters è mintga pass giada 10.',
    'qty.mass.tonnes.hint': 'Tar t, kg, g e mg è mintga pass giada 1000.',
    'qty.mass.tonnes.hint.spoken':
      'Tar tonnas, kilograms, grams e milligrams è mintga pass giada 1000.',
    'qty.units.decimal.hint':
      'Scriva il dumber en la tabella da conversiun. Emplenescha las posiziuns vidas cun 0.',
    'qty.mass.units.feedback.factor-hundred':
      'Tranter kg e g è il pass 1000, betg 100. Kilo vul dir milli: {rel}.',
    'qty.mass.units.feedback.mixed-joined':
      'Ils dumbers na pon betg simplamain vegnir scrits in sper l’auter. Convertescha ils kg en g e dumbra ils g latiers: 2 kg 50 g = 2000 g + 50 g = 2050 g.',
    'qty.mass.units.feedback.wrong-direction':
      'Il cuntrari: In kg è pli grev ch’in g, pia dovri damain kg. Da g a kg divides ti, da kg a g multiplitgeschas ti.',
    'qty.capacity.units.feedback.dl-factor-hundred':
      'Diesch magials da 1 dl emplenischan in liter: {rel}.',
    'qty.capacity.units.feedback.ml-factor-hundred':
      'Da l a ml èn quai trais pass da 10: l, dl, cl, ml. Pia vala {rel}.',
    'qty.capacity.units.feedback.dl-ml-ten':
      'Tranter dl e ml è anc cl. Quai èn dus pass da 10: {rel}.',
    'qty.mass.tonnes.feedback.factor-hundred': 'Tar ils pais è mintga pass 1000, betg 100: {rel}.',
    'qty.mass.tonnes.feedback.one-step': 'Ti has fatg mo in pass. I dat dus pass da 1000: {rel}.',
    'qty.units.decimal.feedback.digits-as-unit':
      'Las cifras suenter il punct n’èn betg simplamain la pitschna unitad. Scriva il dumber en la tabella da conversiun: {rel}.',
    'qty.units.decimal.feedback.zero-dropped':
      'Fa attenziun a las nullas suenter il punct. Perquai che {rel}, tutgan {places, plural, one {# posiziun} other {# posiziuns}} suenter il punct a la pitschna unitad. Emplenescha las posiziuns vidas cun 0.',
    'qty.units.decimal.feedback.dl-two-places':
      'In dl è in decim liter. El stat a l’emprima posiziun suenter il punct: 3 l 4 dl = 3.4 l.',
    'qty.mass.units.lesson.kilo':
      'Ti enconuschas 1 km = 1000 m. Kilo vul adina dir milli: 1 kg = 1000 g. In pachet farina pesa 1 kg, ina tavla chocolada 100 g. Diesch tavlas pesan tuttina bler sco la farina.',
    'qty.mass.units.lesson.table':
      'En la tabella da conversiun ha g trais colonnas: tschientinas, diesch e singuls. Tar 2 kg 50 g vegn il 2 sut kg e 50 en las colonnas dals g. La colonna vida survegn in 0. Legì en g: 2050 g.',
    'qty.capacity.units.lesson.glasses':
      'In pitschen magiel cuntegna 1 dl. Diesch tals magials emplenischan ina buttiglia d’in liter: 1 l = 10 dl. Er vinavant va quai en pass da diesch: 1 dl = 10 cl, 1 cl = 10 ml. Pia è 1 l = 1000 ml.',
    'qty.mass.tonnes.lesson.steps':
      'Tar ils pais è mintga pass 1000: 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg. Chargias grevas sco camiuns mesira ins en t, medicaments en mg.',
    'qty.units.decimal.lesson.table':
      'Scriva 2.5 kg en la tabella da conversiun: Il 2 vegn sut kg, il 5 en la proxima colonna. Quai èn las tschientinas dals g. Emplenescha cun 0 e legia en g: 2.5 kg = 2500 g.',
    'qty.mass-capacity.summary.h-mass': 'Pais',
    'qty.mass-capacity.summary.mass-rule':
      'Tar t, kg, g e mg è mintga pass 1000. Kilo vul dir milli, milli vul dir in millesim.',
    'qty.mass-capacity.summary.mass-picture':
      'En la tabella da conversiun ha g trais colonnas: 2 kg 50 g = 2050 g.',
    'qty.mass-capacity.summary.h-capacity': 'Capacitads',
    'qty.mass-capacity.summary.capacity-rule':
      'Tar l, dl, cl e ml è mintga pass 10. Pia è 1 l = 10 dl = 100 cl = 1000 ml.',
    'qty.mass-capacity.summary.capacity-picture':
      '1.25 l en la tabella da conversiun: 1 l 2 dl 5 cl = 1250 ml.',
    'qty.mass-capacity.summary.direction':
      'Unitad pli pitschna, dumber pli grond: Da kg a g multiplitgeschas ti, da g a kg divides ti.',
    'qty.mass-capacity.summary.h-decimal': 'Dumbers decimals e indicaziuns maschadadas',
    'qty.mass-capacity.summary.decimal':
      'Tar kg tutgan trais posiziuns suenter il punct als g: 1 kg 50 g = 1.050 kg. Tar l è l’emprima posiziun suenter il punct il dl: 3 l 4 dl = 3.4 l.',
    'qty.mass-capacity.summary.benchmarks':
      'Per stimar: 1 l latg, in magiel 2 dl, ina pitschna buttiglia da PET 5 dl; 1 kg farina, 250 g paintg, 100 g chocolada. 1 l aua pesa var 1 kg.',
    'qty.mass-capacity.word.mass': 'pais',
    'qty.mass-capacity.word.mass.meaning':
      'Quant grev che insatge è. Ins al mesira en g, kg, t u mg.',
    'qty.mass-capacity.word.scale': 'stadaira',
    'qty.mass-capacity.word.scale.meaning': 'Cun quella pesa ins: Ella mussa il pais.',
    'qty.mass-capacity.word.kilo': 'kilo',
    'qty.mass-capacity.word.kilo.meaning': 'Vul dir milli: 1 kg = 1000 g, 1 km = 1000 m.',
    'qty.mass-capacity.word.milli': 'milli',
    'qty.mass-capacity.word.milli.meaning':
      'Vul dir in millesim: 1 mg è in millesim g, 1 ml in millesim l.',
    'qty.mass-capacity.word.capacity': 'capacitad',
    'qty.mass-capacity.word.capacity.meaning':
      'Quant che va en in recipient. Ins la mesira en l, dl, cl e ml.',
    'qty.mass-capacity.word.decilitre': 'deciliter',
    'qty.mass-capacity.word.decilitre.meaning':
      'In decim liter. In pitschen magiel cuntegna var 1 dl fin 2 dl.',
    'qty.mass-capacity.use.baking.who': 'Cun far pasta a chasa',
    'qty.mass-capacity.use.baking':
      'Per ina tretscha pesa in uffant cun ses bab farina sin la stadaira e mesira latg en il mesirader. In recept dovra per exempel 500 g farina e 3 dl latg. Per duas tretschas dovri 1000 g = 1 kg farina e 6 dl latg.',
    'qty.mass-capacity.use.baking.slider': 'Dumber da tretschas',
    'qty.mass-capacity.use.baking.flour': 'Farina',
    'qty.mass-capacity.use.baking.milk': 'Latg',
    'qty.mass-capacity.use.trip.who': 'Avant l’excursiun da scola',
    'qty.mass-capacity.use.trip':
      'Ina scolara pachetescha ses rucksac: La buttiglia d’aua cun 5 dl pesa var 0.5 kg, il picnic 350 g, il rucksac vid 1.2 kg. Ensemen: 0.5 kg + 0.35 kg + 1.2 kg = 2.05 kg.',
    'qty.mass-capacity.use.cook.who': 'Cuschinier EFZ',
    'qty.mass-capacity.use.cook':
      'In recept per ina sosa è per 10 portiuns e dovra 4 dl groma. Per 30 portiuns quinta il cuschinier 3 · 4 dl = 12 dl = 1.2 l.',
    'qty.mass-capacity.use.cook.slider': 'Portiuns',
    'qty.mass-capacity.use.cook.dl': 'Groma en dl',
    'qty.mass-capacity.use.cook.l': 'Groma en l',
    'qty.mass-capacity.use.pharmacy.who': 'Assistenta da farmacia EFZ',
    'qty.mass-capacity.use.pharmacy':
      'Ina clienta dumonda quanta substanza activa che duas tablettas da 500 mg cuntegnan. L’assistenta da farmacia declera: 2 · 500 mg = 1000 mg = 1 g.',
  },
}
