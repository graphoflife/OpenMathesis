/**
 * Messages of the topic qty.speed (vocabulary: theory.md section 9). Swiss rules: never ß; French
 * NNBSP before ? ! ; and NBSP before :. Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'qty.speed.unit.km': 'km',
    'qty.speed.unit.kmh': 'km/h',
    'qty.speed.unit.h': 'h',
    'qty.speed.unit.min': 'min',
    'qty.speed.unit.ms': 'm/s',
    'qty.speed.q.km': '{v} km',
    'qty.speed.q.km.spoken': '{v} Kilometer',
    'qty.speed.q.kmh': '{v} km/h',
    'qty.speed.q.kmh.spoken': '{v} Kilometer pro Stunde',
    'qty.speed.q.h': '{v} h',
    'qty.speed.q.h.spoken': '{v, plural, one {# Stunde} other {# Stunden}}',
    'qty.speed.q.min': '{v} min',
    'qty.speed.q.min.spoken': '{v, plural, one {# Minute} other {# Minuten}}',
    'qty.speed.q.m': '{v} m',
    'qty.speed.q.m.spoken': '{v} Meter',
    'qty.speed.q.s': '{v} s',
    'qty.speed.q.s.spoken': '{v, plural, one {# Sekunde} other {# Sekunden}}',
    'qty.speed.q.ms': '{v} m/s',
    'qty.speed.q.ms.spoken': '{v} Meter pro Sekunde',
    'qty.speed.time.h': '{h} h',
    'qty.speed.time.h.spoken': '{h, plural, one {# Stunde} other {# Stunden}}',
    'qty.speed.time.min': '{m} min',
    'qty.speed.time.min.spoken': '{m, plural, one {# Minute} other {# Minuten}}',
    'qty.speed.time.hmin': '{h} h {m} min',
    'qty.speed.time.hmin.spoken':
      '{h, plural, one {# Stunde} other {# Stunden}} {m, plural, one {# Minute} other {# Minuten}}',
    'qty.speed.calc.prompt.distance':
      '{ctx, select, hike {Eine Wandergruppe geht} bike {Eine Velofahrerin fährt} car {Ein Auto fährt} other {Ein Zug fährt}} {t} lang mit {v}. Wie lang ist die Strecke?',
    'qty.speed.calc.prompt.speed':
      '{ctx, select, hike {Eine Wandergruppe geht} bike {Eine Velofahrerin fährt} car {Ein Auto fährt} other {Ein Zug fährt}} {s} in {t}. Wie gross ist die Durchschnittsgeschwindigkeit?',
    'qty.speed.calc.prompt.time':
      '{ctx, select, hike {Eine Wandergruppe geht} bike {Eine Velofahrerin fährt} car {Ein Auto fährt} other {Ein Zug fährt}} {s} mit durchschnittlich {v}. Wie lange dauert das? {form, select, h {Gib die Zeit in Stunden an.} min {Gib die Zeit in Minuten an.} other {Gib die Zeit in Stunden und Minuten an.}}',
    'qty.speed.calc.prompt.compare':
      '{ctx, select, hike {Zwei Wandergruppen} bike {Zwei Velofahrerinnen} car {Zwei Autos} other {Zwei Züge}} sind unterwegs. A legt {sa} in {ta} zurück, B {sb} in {tb}. Wer ist im Durchschnitt schneller?',
    'qty.speed.calc.option.a': 'A ist schneller.',
    'qty.speed.calc.option.b': 'B ist schneller.',
    'qty.speed.calc.option.same': 'Beide sind gleich schnell.',
    'qty.speed.calc.word.distance': 'Strecke',
    'qty.speed.calc.word.time': 'Zeit',
    'qty.speed.calc.word.who': 'Wer',
    'qty.speed.calc.hint.per-hour': '{v} heisst: {km} in einer Stunde.',
    'qty.speed.calc.hint.hours': '{t} sind {th}.',
    'qty.speed.calc.hint.whole-hours':
      'In {t} kommt man so viele Male so weit, wie es Stunden sind.',
    'qty.speed.calc.hint.speed':
      'Geschwindigkeit in km/h heisst Kilometer pro Stunde. Teile die Strecke durch die Zeit in Stunden.',
    'qty.speed.calc.hint.speed.spoken':
      'Geschwindigkeit in Kilometer pro Stunde heisst: Wie viele Kilometer in einer Stunde? Teile die Strecke durch die Zeit in Stunden.',
    'qty.speed.calc.hint.minutes':
      '{t} sind {T}. Rechne zuerst aus, wie weit man in {g} kommt, dann in 60 Minuten.',
    'qty.speed.calc.hint.time': 'Teile die Strecke durch die Geschwindigkeit.',
    'qty.speed.calc.hint.time-estimate':
      'In einer Stunde schafft man {v}. Wie viele Stunden oder Minuten braucht man für {s}?',
    'qty.speed.calc.hint.compare': 'Rechne für beide aus, wie weit sie in einer Stunde kommen.',
    'qty.speed.calc.hint.compare-minutes':
      'Rechne über die Minuten: A braucht {ta} Minuten, B {tb} Minuten. Eine Stunde hat 60 Minuten.',
    'qty.speed.calc.feedback.minutes-as-decimal':
      'Eine Stunde hat 60 Minuten, nicht 100. Darum sind {t} nicht {wrong}. Rechne die Minuten richtig in Stunden um oder rechne über die Minuten.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare':
      'Eine Stunde hat 60 Minuten, nicht 100: 1 h 30 min sind 1.5 h, nicht 1.3 h. Rechne die Zeiten richtig um oder rechne über die Minuten.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare.spoken':
      'Eine Stunde hat 60 Minuten, nicht 100: 1 Stunde 30 Minuten sind 1,5 Stunden, nicht 1,3 Stunden. Rechne die Zeiten richtig um oder rechne über die Minuten.',
    'qty.speed.calc.feedback.minutes-as-hours':
      '{t} sind weniger als eine Stunde. Rechne zuerst in Stunden um: {t} sind {th}.',
    'qty.speed.calc.feedback.multiplied':
      'km/h heisst Kilometer pro Stunde: Strecke geteilt durch Zeit. Hier wird geteilt, nicht multipliziert.',
    'qty.speed.calc.feedback.multiplied.spoken':
      'Kilometer pro Stunde heisst: Strecke geteilt durch Zeit. Hier wird geteilt, nicht multipliziert.',
    'qty.speed.calc.feedback.divided-wrong-way':
      'Teile die Strecke durch die Zeit, nicht die Zeit durch die Strecke. So erhältst du Kilometer pro Stunde.',
    'qty.speed.calc.feedback.divided-wrong-way-time':
      'Teile die Strecke durch die Geschwindigkeit: {s} durch {v}. Schätze: Ist die Strecke länger als {v}, dauert es länger als eine Stunde.',
    'qty.speed.calc.feedback.time-as-decimal-h':
      'Ins Feld gehören Stunden als Dezimalzahl. {t} sind {th}, nicht {wrong} h: Eine Stunde hat 60 Minuten, nicht 100.',
    'qty.speed.calc.feedback.time-as-decimal-h.spoken':
      'Ins Feld gehören Stunden als Dezimalzahl. {t} sind {th}, nicht {wrong} Stunden: Eine Stunde hat 60 Minuten, nicht 100.',
    'qty.speed.calc.feedback.time-as-decimal-min':
      '{th} sind nicht {wrong}: Die Stellen nach dem Punkt sind keine Minuten. Eine Stunde hat 60 Minuten, also sind {th} genau {t}.',
    'qty.speed.calc.step.to-hours': '{t} sind {th}.',
    'qty.speed.calc.step.to-minutes': 'Rechne die Zeit in Minuten um: {t} sind {T}.',
    'qty.speed.calc.step.per-hour': '{v} heisst: In einer Stunde kommt man {km} weit.',
    'qty.speed.calc.step.multiply': 'Multipliziere mit der Zeit in Stunden: {eq}.',
    'qty.speed.calc.step.result-distance': 'In {t} ist die Strecke {s} lang.',
    'qty.speed.calc.step.speed-rule':
      'Geschwindigkeit in km/h heisst: Wie viele Kilometer in einer Stunde? Teile die Strecke durch die Zeit in Stunden.',
    'qty.speed.calc.step.speed-rule.spoken':
      'Geschwindigkeit in Kilometer pro Stunde heisst: Wie viele Kilometer in einer Stunde? Teile die Strecke durch die Zeit in Stunden.',
    'qty.speed.calc.step.divide': 'Teile: {eq}.',
    'qty.speed.calc.step.minutes-down': 'In {g}: {eq}, also {km}.',
    'qty.speed.calc.step.minutes-up': 'In 60 Minuten: {eq}, also {km}.',
    'qty.speed.calc.step.result-speed': 'Die Durchschnittsgeschwindigkeit ist {v}.',
    'qty.speed.calc.step.time-rule':
      '{v} heisst: {km} in einer Stunde. Teile die Strecke durch die Geschwindigkeit.',
    'qty.speed.calc.step.divide-time': 'Teile: {eq}.',
    'qty.speed.calc.step.time-minutes':
      'Strecke durch Geschwindigkeit gibt die Zeit in Stunden. Mal 60 gibt die Minuten: {eq}, also {T}.',
    'qty.speed.calc.step.split': '{T} sind {h} und {m, plural, one {# Minute} other {# Minuten}}.',
    'qty.speed.calc.step.result-time': 'Es dauert {t}.',
    'qty.speed.calc.step.compare-rule':
      'Rechne für beide die Geschwindigkeit aus: Wie weit kommen sie in 60 Minuten?',
    'qty.speed.calc.step.compare-trip': '{who}: {s} in {T}. In 60 Minuten: {eq}, also {v}.',
    'qty.speed.calc.step.compare-a': '{va} ist mehr als {vb}: A ist schneller.',
    'qty.speed.calc.step.compare-b': '{vb} ist mehr als {va}: B ist schneller.',
    'qty.speed.calc.step.compare-same': 'Beide fahren {va}: Sie sind gleich schnell.',
    'qty.speed.convert.prompt.ms-kmh': 'Rechne {x} in km/h um.',
    'qty.speed.convert.prompt.ms-kmh.spoken': 'Rechne {x} in Kilometer pro Stunde um.',
    'qty.speed.convert.prompt.kmh-ms': 'Rechne {x} in m/s um.',
    'qty.speed.convert.prompt.kmh-ms.spoken': 'Rechne {x} in Meter pro Sekunde um.',
    'qty.speed.convert.prompt.run':
      '{mover, select, run {Eine Läuferin} swim {Ein Schwimmer} other {Eine Velofahrerin}} legt {d} in {sec} zurück. Wie schnell ist das in km/h?',
    'qty.speed.convert.prompt.run.spoken':
      '{mover, select, run {Eine Läuferin} swim {Ein Schwimmer} other {Eine Velofahrerin}} legt {d} in {sec} zurück. Wie schnell ist das in Kilometer pro Stunde?',
    'qty.speed.convert.prompt.compare':
      '{animal, select, cheetah {Ein Gepard} horse {Ein Pferd} hare {Ein Hase} other {Ein Strauss}} kann etwa {x} schnell laufen. {vehicle, select, car {Ein Auto} other {Ein Zug}} fährt {ms}. Wer ist schneller?',
    'qty.speed.convert.option.animal':
      '{animal, select, cheetah {Der Gepard} horse {Das Pferd} hare {Der Hase} other {Der Strauss}}',
    'qty.speed.convert.option.vehicle': '{vehicle, select, car {Das Auto} other {Der Zug}}',
    'qty.speed.convert.option.same': 'Beide sind gleich schnell.',
    'qty.speed.convert.step.run': 'Teile die Strecke durch die Zeit: {eq}, also {v}.',
    'qty.speed.convert.step.factor':
      '1 m/s heisst 1 m in jeder Sekunde. Eine Stunde hat 3600 Sekunden: 3600 m = 3.6 km. Also 1 m/s = 3.6 km/h.',
    'qty.speed.convert.step.factor.spoken':
      '1 Meter pro Sekunde heisst 1 Meter in jeder Sekunde. Eine Stunde hat 3600 Sekunden: 3600 Meter sind 3,6 Kilometer. Also ist 1 Meter pro Sekunde gleich 3,6 Kilometer pro Stunde.',
    'qty.speed.convert.step.multiply': 'Von m/s zu km/h: mal 3.6. {eq}, also {v}.',
    'qty.speed.convert.step.multiply.spoken':
      'Von Meter pro Sekunde zu Kilometer pro Stunde: mal 3,6. {eq}, also {v}.',
    'qty.speed.convert.step.divide': 'Von km/h zu m/s: durch 3.6. {eq}, also {v}.',
    'qty.speed.convert.step.divide.spoken':
      'Von Kilometer pro Stunde zu Meter pro Sekunde: durch 3,6. {eq}, also {v}.',
    'qty.speed.convert.step.check-smaller':
      'Achtung: In m/s ist die Zahl kleiner als in km/h. Zum Vergleich: 36 km/h = 10 m/s.',
    'qty.speed.convert.step.check-smaller.spoken':
      'Achtung: In Meter pro Sekunde ist die Zahl kleiner als in Kilometer pro Stunde. Zum Vergleich: 36 Kilometer pro Stunde sind 10 Meter pro Sekunde.',
    'qty.speed.convert.step.same-unit':
      'Vergleichen kann man nur in derselben Einheit. Rechne die m/s in km/h um.',
    'qty.speed.convert.step.same-unit.spoken':
      'Vergleichen kann man nur in derselben Einheit. Rechne die Meter pro Sekunde in Kilometer pro Stunde um.',
    'qty.speed.convert.step.compare-animal':
      '{x} ist mehr als {v}: {animal, select, cheetah {Der Gepard} horse {Das Pferd} hare {Der Hase} other {Der Strauss}} ist schneller.',
    'qty.speed.convert.step.compare-vehicle':
      '{v} ist mehr als {x}: {vehicle, select, car {Das Auto} other {Der Zug}} ist schneller.',
    'qty.speed.convert.step.compare-same': 'Beide schaffen {x}: Sie sind gleich schnell.',
    'qty.speed.convert.hint.factor': '1 m/s = 3.6 km/h. Merke dir: 10 m/s = 36 km/h.',
    'qty.speed.convert.hint.factor.spoken':
      '1 Meter pro Sekunde sind 3,6 Kilometer pro Stunde. Merke dir: 10 Meter pro Sekunde sind 36 Kilometer pro Stunde.',
    'qty.speed.convert.hint.run': 'Berechne zuerst die Meter pro Sekunde, dann mal 3.6.',
    'qty.speed.convert.hint.run.spoken': 'Berechne zuerst die Meter pro Sekunde, dann mal 3,6.',
    'qty.speed.convert.hint.smaller': 'In m/s ist die Zahl kleiner: Teile durch 3.6.',
    'qty.speed.convert.hint.smaller.spoken':
      'In Meter pro Sekunde ist die Zahl kleiner: Teile durch 3,6.',
    'qty.speed.convert.hint.larger': 'In km/h ist die Zahl grösser: Multipliziere mit 3.6.',
    'qty.speed.convert.hint.larger.spoken':
      'In Kilometer pro Stunde ist die Zahl grösser: Multipliziere mit 3,6.',
    'qty.speed.convert.feedback.wrong-direction-ms':
      'In m/s ist die Zahl kleiner als in km/h. Teile durch 3.6, statt zu multiplizieren.',
    'qty.speed.convert.feedback.wrong-direction-ms.spoken':
      'In Meter pro Sekunde ist die Zahl kleiner als in Kilometer pro Stunde. Teile durch 3,6, statt zu multiplizieren.',
    'qty.speed.convert.feedback.wrong-direction-kmh':
      'In km/h ist die Zahl grösser als in m/s. Multipliziere die m/s mit 3.6, statt zu teilen.',
    'qty.speed.convert.feedback.wrong-direction-kmh.spoken':
      'In Kilometer pro Stunde ist die Zahl grösser als in Meter pro Sekunde. Multipliziere mit 3,6, statt zu teilen.',
    'qty.speed.convert.feedback.by-60':
      'Eine Stunde hat 3600 Sekunden, nicht 60. Und 1 km sind 1000 m. Zusammen gibt das den Faktor 3.6.',
    'qty.speed.convert.feedback.by-60.spoken':
      'Eine Stunde hat 3600 Sekunden, nicht 60. Und 1 Kilometer sind 1000 Meter. Zusammen gibt das den Faktor 3,6.',
    'qty.speed.convert.feedback.length-only':
      'Du hast nur die Länge umgerechnet, nicht die Zeit. km in m heisst mal 1000, aber eine Stunde hat auch 3600 Sekunden: Teile noch durch 3600.',
    'qty.speed.convert.feedback.length-only.spoken':
      'Du hast nur die Länge umgerechnet, nicht die Zeit. Kilometer in Meter heisst mal 1000, aber eine Stunde hat auch 3600 Sekunden: Teile noch durch 3600.',
    'qty.speed.lesson.per-hour':
      '80 km/h heisst: Wer so weiterfährt, ist nach einer Stunde 80 km weiter. Nach einer halben Stunde 40 km, nach zwei Stunden 160 km.',
    'qty.speed.lesson.per-hour.spoken':
      '80 Kilometer pro Stunde heisst: Wer so weiterfährt, ist nach einer Stunde 80 Kilometer weiter. Nach einer halben Stunde 40 Kilometer, nach zwei Stunden 160 Kilometer.',
    'qty.speed.lesson.formulas':
      'Strecke = Geschwindigkeit mal Zeit. Umgekehrt: Geschwindigkeit = Strecke durch Zeit, und Zeit = Strecke durch Geschwindigkeit. Die Zeit immer in Stunden, wenn die Geschwindigkeit in km/h ist.',
    'qty.speed.lesson.formulas.spoken':
      'Strecke gleich Geschwindigkeit mal Zeit. Umgekehrt: Geschwindigkeit gleich Strecke durch Zeit, und Zeit gleich Strecke durch Geschwindigkeit. Die Zeit immer in Stunden, wenn die Geschwindigkeit in Kilometer pro Stunde ist.',
    'qty.speed.lesson.minutes':
      'Eine Stunde hat 60 Minuten, nicht 100. Eine halbe Stunde sind 30 min und 0.5 h. Also sind 1 h 30 min genau 1.5 h, nicht 1.3 h.',
    'qty.speed.lesson.minutes.spoken':
      'Eine Stunde hat 60 Minuten, nicht 100. Eine halbe Stunde sind 30 Minuten und 0,5 Stunden. Also sind 1 Stunde 30 Minuten genau 1,5 Stunden, nicht 1,3 Stunden.',
    'qty.speed.lesson.minute-route':
      'Bei 20 oder 40 Minuten rechnest du besser über die Minuten: 24 km in 1 h 20 min, also in 80 min. In 20 min sind es 6 km, in 60 min dreimal so viel: 18 km. Das sind 18 km/h.',
    'qty.speed.lesson.minute-route.spoken':
      'Bei 20 oder 40 Minuten rechnest du besser über die Minuten: 24 Kilometer in 1 Stunde 20 Minuten, also in 80 Minuten. In 20 Minuten sind es 6 Kilometer, in 60 Minuten dreimal so viel: 18 Kilometer. Das sind 18 Kilometer pro Stunde.',
    'qty.speed.lesson.factor':
      'In einer Sekunde 10 m: In einer Stunde sind das 3600 mal 10 m = 36 km. Also 10 m/s = 36 km/h. Von m/s zu km/h mal 3.6, zurück durch 3.6.',
    'qty.speed.lesson.factor.spoken':
      'In einer Sekunde 10 Meter: In einer Stunde sind das 3600 mal 10 Meter, also 36 Kilometer. Also sind 10 Meter pro Sekunde 36 Kilometer pro Stunde. Von Meter pro Sekunde zu Kilometer pro Stunde mal 3,6, zurück durch 3,6.',
    'qty.speed.summary.h-speed': 'Weg in einer Stunde',
    'qty.speed.summary.speed':
      'Die Geschwindigkeit sagt, wie weit man in einer Zeiteinheit kommt. 80 km/h heisst: 80 km in einer Stunde. Auf einer echten Fahrt ist das die Durchschnittsgeschwindigkeit.',
    'qty.speed.summary.speed.spoken':
      'Die Geschwindigkeit sagt, wie weit man in einer Zeiteinheit kommt. 80 Kilometer pro Stunde heisst: 80 Kilometer in einer Stunde. Auf einer echten Fahrt ist das die Durchschnittsgeschwindigkeit.',
    'qty.speed.summary.speed-picture': 'Bei 80 km/h: 40 km in 30 min, 160 km in 2 h.',
    'qty.speed.summary.speed-picture.spoken':
      'Bei 80 Kilometer pro Stunde: 40 Kilometer in 30 Minuten, 160 Kilometer in 2 Stunden.',
    'qty.speed.summary.formulas':
      'Strecke s, Geschwindigkeit v, Zeit t: Strecke = Geschwindigkeit mal Zeit. Daraus folgen die beiden anderen Formeln.',
    'qty.speed.summary.h-minutes': 'Minuten sind keine Dezimalen',
    'qty.speed.summary.minutes':
      'Eine Stunde hat 60 Minuten: 15 min = 0.25 h, 30 min = 0.5 h, 45 min = 0.75 h. Bei 20 oder 40 min rechne über die Minuten.',
    'qty.speed.summary.minutes.spoken':
      'Eine Stunde hat 60 Minuten: 15 Minuten sind 0,25 Stunden, 30 Minuten sind 0,5 Stunden, 45 Minuten sind 0,75 Stunden. Bei 20 oder 40 Minuten rechne über die Minuten.',
    'qty.speed.summary.h-convert': 'km/h und m/s',
    'qty.speed.summary.h-convert.spoken': 'Kilometer pro Stunde und Meter pro Sekunde',
    'qty.speed.summary.convert':
      'Von m/s zu km/h mal 3.6, von km/h zu m/s durch 3.6. Die Zahl in km/h ist immer die grössere. Merke: 10 m/s = 36 km/h.',
    'qty.speed.summary.convert.spoken':
      'Von Meter pro Sekunde zu Kilometer pro Stunde mal 3,6, zurück durch 3,6. Die Zahl in Kilometer pro Stunde ist immer die grössere. Merke: 10 Meter pro Sekunde sind 36 Kilometer pro Stunde.',
    'qty.speed.summary.estimate':
      'Zum Schätzen: Zu Fuss etwa 4 bis 5 km/h, mit dem Velo 15 bis 20 km/h, ein Auto im Ort 50 km/h, ein Intercity 100 bis 200 km/h.',
    'qty.speed.summary.estimate.spoken':
      'Zum Schätzen: Zu Fuss etwa 4 bis 5 Kilometer pro Stunde, mit dem Velo 15 bis 20, ein Auto im Ort 50, ein Intercity 100 bis 200 Kilometer pro Stunde.',
    'qty.speed.word.speed': 'Geschwindigkeit',
    'qty.speed.word.speed.meaning':
      'Wie weit man in einer Zeiteinheit kommt, zum Beispiel in km/h.',
    'qty.speed.word.speed.meaning.spoken':
      'Wie weit man in einer Zeiteinheit kommt, zum Beispiel in Kilometer pro Stunde.',
    'qty.speed.word.average': 'Durchschnittsgeschwindigkeit',
    'qty.speed.word.average.meaning':
      'Die ganze Strecke durch die ganze Zeit, auch wenn man unterwegs mal schneller und mal langsamer war.',
    'qty.speed.word.distance': 'Strecke',
    'qty.speed.word.distance.meaning': 'Der Weg, den man zurücklegt, zum Beispiel in km.',
    'qty.speed.word.distance.meaning.spoken':
      'Der Weg, den man zurücklegt, zum Beispiel in Kilometer.',
    'qty.speed.word.time': 'Zeit (Dauer)',
    'qty.speed.word.time.meaning': 'Wie lange man unterwegs ist, in Stunden oder Minuten.',
    'qty.speed.word.kmh': 'km/h',
    'qty.speed.word.kmh.spoken': 'Kilometer pro Stunde',
    'qty.speed.word.kmh.meaning': 'Kilometer pro Stunde: Kilometer geteilt durch Stunden.',
    'qty.speed.word.ms': 'm/s',
    'qty.speed.word.ms.spoken': 'Meter pro Sekunde',
    'qty.speed.word.ms.meaning':
      'Meter pro Sekunde: für Läufe, Wind und in der Physik. 1 m/s = 3.6 km/h.',
    'qty.speed.word.ms.meaning.spoken':
      'Meter pro Sekunde: für Läufe, Wind und in der Physik. 1 Meter pro Sekunde sind 3,6 Kilometer pro Stunde.',
    'qty.speed.word.convert': 'umrechnen',
    'qty.speed.word.convert.meaning':
      'Dieselbe Geschwindigkeit in einer anderen Einheit schreiben.',
    'qty.speed.use.everyday': 'Im Alltag',
    'qty.speed.use.badi':
      'Die Badi ist {s} weit weg. Mit dem Velo fährst du etwa {v}. Das dauert 12 : 16 = 0.75 h, also {t}.',
    'qty.speed.use.badi.spoken':
      'Die Badi ist {s} weit weg. Mit dem Velo fährst du etwa {v}. Das dauert 12 durch 16 gleich 0,75 Stunden, also {t}.',
    'qty.speed.use.badi.slider': 'Geschwindigkeit in km/h',
    'qty.speed.use.badi.slider.spoken': 'Geschwindigkeit in Kilometer pro Stunde',
    'qty.speed.use.badi.time': 'Fahrzeit für 12 km',
    'qty.speed.use.badi.time.spoken': 'Fahrzeit für 12 Kilometer',
    'qty.speed.use.hike':
      'Eine Familie plant eine Wanderung von {s} auf flachem Weg. Wer mit etwa {v} rechnet, braucht {t}, ohne Pausen.',
    'qty.speed.use.hike.slider': 'Strecke in km',
    'qty.speed.use.hike.slider.spoken': 'Strecke in Kilometer',
    'qty.speed.use.hike.time': 'Gehzeit bei 4 km/h',
    'qty.speed.use.hike.time.spoken': 'Gehzeit bei 4 Kilometer pro Stunde',
    'qty.speed.use.train.who': 'Eine Lokführerin',
    'qty.speed.use.train':
      'Sie fährt einen Abschnitt von {s} mit {v}. Sie weiss: Das dauert ein Viertel einer Stunde, also {t}. So hält sie den Fahrplan ein.',
    'qty.speed.use.truck.who': 'Ein Strassentransportfachmann EFZ',
    'qty.speed.use.truck':
      'Er plant eine Tour von {s}. Mit Verkehr und Ortsdurchfahrten rechnet er mit durchschnittlich {v}. Die Fahrzeit ist dann {t}, ohne Pausen.',
    'qty.speed.use.truck.slider': 'Durchschnitt in km/h',
    'qty.speed.use.truck.slider.spoken': 'Durchschnitt in Kilometer pro Stunde',
    'qty.speed.use.truck.time': 'Fahrzeit für 360 km',
    'qty.speed.use.truck.time.spoken': 'Fahrzeit für 360 Kilometer',
    'qty.speed.use.wind.who': 'Eine Meteorologin',
    'qty.speed.use.wind':
      'Messgeräte geben den Wind oft in m/s an, eine Warnung für die Bevölkerung in km/h. {ms} sind {kmh}: ein Sturm.',
    'qty.speed.use.wind.spoken':
      'Messgeräte geben den Wind oft in Meter pro Sekunde an, eine Warnung für die Bevölkerung in Kilometer pro Stunde. {ms} sind {kmh}: ein Sturm.',
    'qty.speed.use.wind.slider': 'Wind in m/s',
    'qty.speed.use.wind.slider.spoken': 'Wind in Meter pro Sekunde',
    'qty.speed.use.wind.kmh': 'Wind in km/h',
    'qty.speed.use.wind.kmh.spoken': 'Wind in Kilometer pro Stunde',
  },
  'fr-CH': {
    'qty.speed.unit.km': 'km',
    'qty.speed.unit.kmh': 'km/h',
    'qty.speed.unit.h': 'h',
    'qty.speed.unit.min': 'min',
    'qty.speed.unit.ms': 'm/s',
    'qty.speed.q.km': '{v} km',
    'qty.speed.q.km.spoken': '{v, plural, one {# kilomètre} other {# kilomètres}}',
    'qty.speed.q.kmh': '{v} km/h',
    'qty.speed.q.kmh.spoken': '{v, plural, one {# kilomètre} other {# kilomètres}} par heure',
    'qty.speed.q.h': '{v} h',
    'qty.speed.q.h.spoken': '{v, plural, one {# heure} other {# heures}}',
    'qty.speed.q.min': '{v} min',
    'qty.speed.q.min.spoken': '{v, plural, one {# minute} other {# minutes}}',
    'qty.speed.q.m': '{v} m',
    'qty.speed.q.m.spoken': '{v, plural, one {# mètre} other {# mètres}}',
    'qty.speed.q.s': '{v} s',
    'qty.speed.q.s.spoken': '{v, plural, one {# seconde} other {# secondes}}',
    'qty.speed.q.ms': '{v} m/s',
    'qty.speed.q.ms.spoken': '{v, plural, one {# mètre} other {# mètres}} par seconde',
    'qty.speed.time.h': '{h} h',
    'qty.speed.time.h.spoken': '{h, plural, one {# heure} other {# heures}}',
    'qty.speed.time.min': '{m} min',
    'qty.speed.time.min.spoken': '{m, plural, one {# minute} other {# minutes}}',
    'qty.speed.time.hmin': '{h} h {m} min',
    'qty.speed.time.hmin.spoken':
      '{h, plural, one {# heure} other {# heures}} {m, plural, one {# minute} other {# minutes}}',
    'qty.speed.calc.prompt.distance': `{ctx, select, hike {Un groupe de randonneurs marche} bike {Une cycliste roule} car {Une voiture roule} other {Un train roule}} pendant {t} à {v}. Quelle distance est parcourue${NNBSP}?`,
    'qty.speed.calc.prompt.speed': `{ctx, select, hike {Un groupe de randonneurs parcourt} bike {Une cycliste parcourt} car {Une voiture parcourt} other {Un train parcourt}} {s} en {t}. Quelle est la vitesse moyenne${NNBSP}?`,
    'qty.speed.calc.prompt.time': `{ctx, select, hike {Un groupe de randonneurs parcourt} bike {Une cycliste parcourt} car {Une voiture parcourt} other {Un train parcourt}} {s} à une vitesse moyenne de {v}. Combien de temps cela dure-t-il${NNBSP}? {form, select, h {Donne la durée en heures.} min {Donne la durée en minutes.} other {Donne la durée en heures et minutes.}}`,
    'qty.speed.calc.prompt.compare': `{ctx, select, hike {Deux groupes de randonneurs} bike {Deux cyclistes} car {Deux voitures} other {Deux trains}} sont en route. A parcourt {sa} en {ta}, B {sb} en {tb}. Qui est le plus rapide en moyenne${NNBSP}?`,
    'qty.speed.calc.option.a': 'A est plus rapide.',
    'qty.speed.calc.option.b': 'B est plus rapide.',
    'qty.speed.calc.option.same': 'Les deux sont aussi rapides.',
    'qty.speed.calc.word.distance': 'Distance',
    'qty.speed.calc.word.time': 'Durée',
    'qty.speed.calc.word.who': 'Qui',
    'qty.speed.calc.hint.per-hour': `{v} signifie${NBSP}: {km} en une heure.`,
    'qty.speed.calc.hint.hours': '{t}, c’est {th}.',
    'qty.speed.calc.hint.whole-hours':
      'En {t}, on parcourt cette distance autant de fois qu’il y a d’heures.',
    'qty.speed.calc.hint.speed':
      'Une vitesse en km/h, ce sont des kilomètres par heure. Divise la distance par la durée en heures.',
    'qty.speed.calc.hint.speed.spoken': `Une vitesse en kilomètres par heure signifie${NBSP}: combien de kilomètres en une heure${NNBSP}? Divise la distance par la durée en heures.`,
    'qty.speed.calc.hint.minutes':
      '{t}, c’est {T}. Calcule d’abord la distance parcourue en {g}, puis en 60 minutes.',
    'qty.speed.calc.hint.time': 'Divise la distance par la vitesse.',
    'qty.speed.calc.hint.time-estimate': `En une heure, on parcourt {v}. Combien d’heures ou de minutes faut-il pour {s}${NNBSP}?`,
    'qty.speed.calc.hint.compare': 'Calcule pour les deux la distance parcourue en une heure.',
    'qty.speed.calc.hint.compare-minutes': `Calcule avec les minutes${NBSP}: A met {ta} minutes, B {tb} minutes. Une heure a 60 minutes.`,
    'qty.speed.calc.feedback.minutes-as-decimal':
      'Une heure a 60 minutes, pas 100. Donc {t} ne font pas {wrong}. Convertis correctement les minutes en heures ou calcule avec les minutes.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare': `Une heure a 60 minutes, pas 100${NBSP}: 1 h 30 min font 1,5 h, pas 1,3 h. Convertis correctement les durées ou calcule avec les minutes.`,
    'qty.speed.calc.feedback.minutes-as-decimal-compare.spoken': `Une heure a 60 minutes, pas 100${NBSP}: 1 heure 30 minutes font 1,5 heure, pas 1,3 heure. Convertis correctement les durées ou calcule avec les minutes.`,
    'qty.speed.calc.feedback.minutes-as-hours': `{t}, c’est moins d’une heure. Convertis d’abord en heures${NBSP}: {t} font {th}.`,
    'qty.speed.calc.feedback.multiplied': `km/h signifie kilomètres par heure${NBSP}: distance divisée par durée. Ici, on divise, on ne multiplie pas.`,
    'qty.speed.calc.feedback.multiplied.spoken': `Kilomètres par heure signifie${NBSP}: distance divisée par durée. Ici, on divise, on ne multiplie pas.`,
    'qty.speed.calc.feedback.divided-wrong-way':
      'Divise la distance par la durée, pas la durée par la distance. Tu obtiens ainsi des kilomètres par heure.',
    'qty.speed.calc.feedback.divided-wrong-way-time': `Divise la distance par la vitesse${NBSP}: {s} divisé par {v}. Estime${NBSP}: si la distance est plus longue que {v}, cela dure plus d’une heure.`,
    'qty.speed.calc.feedback.time-as-decimal-h': `La case attend des heures en nombre décimal. {t} font {th}, pas {wrong} h${NBSP}: une heure a 60 minutes, pas 100.`,
    'qty.speed.calc.feedback.time-as-decimal-h.spoken': `La case attend des heures en nombre décimal. {t} font {th}, pas {wrong} heures${NBSP}: une heure a 60 minutes, pas 100.`,
    'qty.speed.calc.feedback.time-as-decimal-min': `{th} ne font pas {wrong}${NBSP}: les chiffres après la virgule ne sont pas des minutes. Une heure a 60 minutes, donc {th} font exactement {t}.`,
    'qty.speed.calc.step.to-hours': '{t} font {th}.',
    'qty.speed.calc.step.to-minutes': `Convertis la durée en minutes${NBSP}: {t} font {T}.`,
    'qty.speed.calc.step.per-hour': `{v} signifie${NBSP}: en une heure, on parcourt {km}.`,
    'qty.speed.calc.step.multiply': `Multiplie par la durée en heures${NBSP}: {eq}.`,
    'qty.speed.calc.step.result-distance': 'En {t}, la distance parcourue est de {s}.',
    'qty.speed.calc.step.speed-rule': `Une vitesse en km/h signifie${NBSP}: combien de kilomètres en une heure${NNBSP}? Divise la distance par la durée en heures.`,
    'qty.speed.calc.step.speed-rule.spoken': `Une vitesse en kilomètres par heure signifie${NBSP}: combien de kilomètres en une heure${NNBSP}? Divise la distance par la durée en heures.`,
    'qty.speed.calc.step.divide': `Divise${NBSP}: {eq}.`,
    'qty.speed.calc.step.minutes-down': `En {g}${NBSP}: {eq}, donc {km}.`,
    'qty.speed.calc.step.minutes-up': `En 60 minutes${NBSP}: {eq}, donc {km}.`,
    'qty.speed.calc.step.result-speed': 'La vitesse moyenne est de {v}.',
    'qty.speed.calc.step.time-rule': `{v} signifie${NBSP}: {km} en une heure. Divise la distance par la vitesse.`,
    'qty.speed.calc.step.divide-time': `Divise${NBSP}: {eq}.`,
    'qty.speed.calc.step.time-minutes': `La distance divisée par la vitesse donne la durée en heures. Fois 60, cela donne les minutes${NBSP}: {eq}, donc {T}.`,
    'qty.speed.calc.step.split': '{T} font {h} et {m, plural, one {# minute} other {# minutes}}.',
    'qty.speed.calc.step.result-time': 'Cela dure {t}.',
    'qty.speed.calc.step.compare-rule': `Calcule la vitesse des deux${NBSP}: quelle distance parcourent-ils en 60 minutes${NNBSP}?`,
    'qty.speed.calc.step.compare-trip': `{who}${NBSP}: {s} en {T}. En 60 minutes${NBSP}: {eq}, donc {v}.`,
    'qty.speed.calc.step.compare-a': `{va}, c’est plus que {vb}${NBSP}: A est plus rapide.`,
    'qty.speed.calc.step.compare-b': `{vb}, c’est plus que {va}${NBSP}: B est plus rapide.`,
    'qty.speed.calc.step.compare-same': `Les deux vont à {va}${NBSP}: ils sont aussi rapides.`,
    'qty.speed.convert.prompt.ms-kmh': 'Convertis {x} en km/h.',
    'qty.speed.convert.prompt.ms-kmh.spoken': 'Convertis {x} en kilomètres par heure.',
    'qty.speed.convert.prompt.kmh-ms': 'Convertis {x} en m/s.',
    'qty.speed.convert.prompt.kmh-ms.spoken': 'Convertis {x} en mètres par seconde.',
    'qty.speed.convert.prompt.run': `{mover, select, run {Une coureuse} swim {Un nageur} other {Une cycliste}} parcourt {d} en {sec}. Quelle est sa vitesse en km/h${NNBSP}?`,
    'qty.speed.convert.prompt.run.spoken': `{mover, select, run {Une coureuse} swim {Un nageur} other {Une cycliste}} parcourt {d} en {sec}. Quelle est sa vitesse en kilomètres par heure${NNBSP}?`,
    'qty.speed.convert.prompt.compare': `{animal, select, cheetah {Un guépard} horse {Un cheval} hare {Un lièvre} other {Une autruche}} peut courir à environ {x}. {vehicle, select, car {Une voiture} other {Un train}} roule à {ms}. Qui est le plus rapide${NNBSP}?`,
    'qty.speed.convert.option.animal':
      '{animal, select, cheetah {Le guépard} horse {Le cheval} hare {Le lièvre} other {L’autruche}}',
    'qty.speed.convert.option.vehicle': '{vehicle, select, car {La voiture} other {Le train}}',
    'qty.speed.convert.option.same': 'Les deux sont aussi rapides.',
    'qty.speed.convert.step.run': `Divise la distance par la durée${NBSP}: {eq}, donc {v}.`,
    'qty.speed.convert.step.factor': `1 m/s signifie 1 m à chaque seconde. Une heure a 3600 secondes${NBSP}: 3600 m = 3,6 km. Donc 1 m/s = 3,6 km/h.`,
    'qty.speed.convert.step.factor.spoken': `1 mètre par seconde signifie 1 mètre à chaque seconde. Une heure a 3600 secondes${NBSP}: 3600 mètres font 3,6 kilomètres. Donc 1 mètre par seconde égale 3,6 kilomètres par heure.`,
    'qty.speed.convert.step.multiply': `De m/s en km/h${NBSP}: fois 3,6. {eq}, donc {v}.`,
    'qty.speed.convert.step.multiply.spoken': `De mètres par seconde en kilomètres par heure${NBSP}: fois 3,6. {eq}, donc {v}.`,
    'qty.speed.convert.step.divide': `De km/h en m/s${NBSP}: divisé par 3,6. {eq}, donc {v}.`,
    'qty.speed.convert.step.divide.spoken': `De kilomètres par heure en mètres par seconde${NBSP}: divisé par 3,6. {eq}, donc {v}.`,
    'qty.speed.convert.step.check-smaller': `Attention${NBSP}: en m/s, le nombre est plus petit qu’en km/h. Pour comparer${NBSP}: 36 km/h = 10 m/s.`,
    'qty.speed.convert.step.check-smaller.spoken': `Attention${NBSP}: en mètres par seconde, le nombre est plus petit qu’en kilomètres par heure. Pour comparer${NBSP}: 36 kilomètres par heure font 10 mètres par seconde.`,
    'qty.speed.convert.step.same-unit':
      'On ne peut comparer que dans la même unité. Convertis les m/s en km/h.',
    'qty.speed.convert.step.same-unit.spoken':
      'On ne peut comparer que dans la même unité. Convertis les mètres par seconde en kilomètres par heure.',
    'qty.speed.convert.step.compare-animal': `{x}, c’est plus que {v}${NBSP}: {animal, select, cheetah {le guépard} horse {le cheval} hare {le lièvre} other {l’autruche}} est plus rapide.`,
    'qty.speed.convert.step.compare-vehicle': `{v}, c’est plus que {x}${NBSP}: {vehicle, select, car {la voiture} other {le train}} est plus rapide.`,
    'qty.speed.convert.step.compare-same': `Les deux atteignent {x}${NBSP}: ils sont aussi rapides.`,
    'qty.speed.convert.hint.factor': `1 m/s = 3,6 km/h. Retiens${NBSP}: 10 m/s = 36 km/h.`,
    'qty.speed.convert.hint.factor.spoken': `1 mètre par seconde font 3,6 kilomètres par heure. Retiens${NBSP}: 10 mètres par seconde font 36 kilomètres par heure.`,
    'qty.speed.convert.hint.run': 'Calcule d’abord les m/s, puis multiplie par 3,6.',
    'qty.speed.convert.hint.run.spoken':
      'Calcule d’abord les mètres par seconde, puis multiplie par 3,6.',
    'qty.speed.convert.hint.smaller': `En m/s, le nombre est plus petit${NBSP}: divise par 3,6.`,
    'qty.speed.convert.hint.smaller.spoken': `En mètres par seconde, le nombre est plus petit${NBSP}: divise par 3,6.`,
    'qty.speed.convert.hint.larger': `En km/h, le nombre est plus grand${NBSP}: multiplie par 3,6.`,
    'qty.speed.convert.hint.larger.spoken': `En kilomètres par heure, le nombre est plus grand${NBSP}: multiplie par 3,6.`,
    'qty.speed.convert.feedback.wrong-direction-ms':
      'En m/s, le nombre est plus petit qu’en km/h. Divise par 3,6 au lieu de multiplier.',
    'qty.speed.convert.feedback.wrong-direction-ms.spoken':
      'En mètres par seconde, le nombre est plus petit qu’en kilomètres par heure. Divise par 3,6 au lieu de multiplier.',
    'qty.speed.convert.feedback.wrong-direction-kmh':
      'En km/h, le nombre est plus grand qu’en m/s. Multiplie les m/s par 3,6 au lieu de diviser.',
    'qty.speed.convert.feedback.wrong-direction-kmh.spoken':
      'En kilomètres par heure, le nombre est plus grand qu’en mètres par seconde. Multiplie par 3,6 au lieu de diviser.',
    'qty.speed.convert.feedback.by-60':
      'Une heure a 3600 secondes, pas 60. Et 1 km fait 1000 m. Ensemble, cela donne le facteur 3,6.',
    'qty.speed.convert.feedback.by-60.spoken':
      'Une heure a 3600 secondes, pas 60. Et 1 kilomètre fait 1000 mètres. Ensemble, cela donne le facteur 3,6.',
    'qty.speed.convert.feedback.length-only': `Tu as converti seulement la longueur, pas le temps. Des km en m, c’est fois 1000, mais une heure a aussi 3600 secondes${NBSP}: divise encore par 3600.`,
    'qty.speed.convert.feedback.length-only.spoken': `Tu as converti seulement la longueur, pas le temps. Des kilomètres en mètres, c’est fois 1000, mais une heure a aussi 3600 secondes${NBSP}: divise encore par 3600.`,
    'qty.speed.lesson.per-hour': `80 km/h signifie${NBSP}: à cette vitesse, on a parcouru 80 km après une heure. Après une demi-heure 40 km, après deux heures 160 km.`,
    'qty.speed.lesson.per-hour.spoken': `80 kilomètres par heure signifie${NBSP}: à cette vitesse, on a parcouru 80 kilomètres après une heure. Après une demi-heure 40 kilomètres, après deux heures 160 kilomètres.`,
    'qty.speed.lesson.formulas': `Distance = vitesse fois durée. Inversement${NBSP}: vitesse = distance divisée par durée, et durée = distance divisée par vitesse. La durée toujours en heures si la vitesse est en km/h.`,
    'qty.speed.lesson.formulas.spoken': `Distance égale vitesse fois durée. Inversement${NBSP}: vitesse égale distance divisée par durée, et durée égale distance divisée par vitesse. La durée toujours en heures si la vitesse est en kilomètres par heure.`,
    'qty.speed.lesson.minutes':
      'Une heure a 60 minutes, pas 100. Une demi-heure, c’est 30 min et 0,5 h. Donc 1 h 30 min font exactement 1,5 h, pas 1,3 h.',
    'qty.speed.lesson.minutes.spoken':
      'Une heure a 60 minutes, pas 100. Une demi-heure, c’est 30 minutes et 0,5 heure. Donc 1 heure 30 minutes font exactement 1,5 heure, pas 1,3 heure.',
    'qty.speed.lesson.minute-route': `Avec 20 ou 40 minutes, calcule plutôt avec les minutes${NBSP}: 24 km en 1 h 20 min, donc en 80 min. En 20 min, cela fait 6 km, en 60 min trois fois plus${NBSP}: 18 km. Cela fait 18 km/h.`,
    'qty.speed.lesson.minute-route.spoken': `Avec 20 ou 40 minutes, calcule plutôt avec les minutes${NBSP}: 24 kilomètres en 1 heure 20 minutes, donc en 80 minutes. En 20 minutes, cela fait 6 kilomètres, en 60 minutes trois fois plus${NBSP}: 18 kilomètres. Cela fait 18 kilomètres par heure.`,
    'qty.speed.lesson.factor': `En une seconde 10 m${NBSP}: en une heure, cela fait 3600 fois 10 m = 36 km. Donc 10 m/s = 36 km/h. De m/s en km/h fois 3,6, dans l’autre sens divisé par 3,6.`,
    'qty.speed.lesson.factor.spoken': `En une seconde 10 mètres${NBSP}: en une heure, cela fait 3600 fois 10 mètres, donc 36 kilomètres. Donc 10 mètres par seconde font 36 kilomètres par heure. De mètres par seconde en kilomètres par heure fois 3,6, dans l’autre sens divisé par 3,6.`,
    'qty.speed.summary.h-speed': 'La distance en une heure',
    'qty.speed.summary.speed': `La vitesse indique la distance parcourue en une unité de temps. 80 km/h signifie${NBSP}: 80 km en une heure. Sur un vrai trajet, c’est la vitesse moyenne.`,
    'qty.speed.summary.speed.spoken': `La vitesse indique la distance parcourue en une unité de temps. 80 kilomètres par heure signifie${NBSP}: 80 kilomètres en une heure. Sur un vrai trajet, c’est la vitesse moyenne.`,
    'qty.speed.summary.speed-picture': `À 80 km/h${NBSP}: 40 km en 30 min, 160 km en 2 h.`,
    'qty.speed.summary.speed-picture.spoken': `À 80 kilomètres par heure${NBSP}: 40 kilomètres en 30 minutes, 160 kilomètres en 2 heures.`,
    'qty.speed.summary.formulas': `Distance s, vitesse v, durée t${NBSP}: distance = vitesse fois durée. Les deux autres formules en découlent.`,
    'qty.speed.summary.h-minutes': 'Les minutes ne sont pas des décimales',
    'qty.speed.summary.minutes': `Une heure a 60 minutes${NBSP}: 15 min = 0,25 h, 30 min = 0,5 h, 45 min = 0,75 h. Avec 20 ou 40 min, calcule avec les minutes.`,
    'qty.speed.summary.minutes.spoken': `Une heure a 60 minutes${NBSP}: 15 minutes font 0,25 heure, 30 minutes font 0,5 heure, 45 minutes font 0,75 heure. Avec 20 ou 40 minutes, calcule avec les minutes.`,
    'qty.speed.summary.h-convert': 'km/h et m/s',
    'qty.speed.summary.h-convert.spoken': 'Kilomètres par heure et mètres par seconde',
    'qty.speed.summary.convert': `De m/s en km/h fois 3,6, de km/h en m/s divisé par 3,6. Le nombre en km/h est toujours le plus grand. Retiens${NBSP}: 10 m/s = 36 km/h.`,
    'qty.speed.summary.convert.spoken': `De mètres par seconde en kilomètres par heure fois 3,6, dans l’autre sens divisé par 3,6. Le nombre en kilomètres par heure est toujours le plus grand. Retiens${NBSP}: 10 mètres par seconde font 36 kilomètres par heure.`,
    'qty.speed.summary.estimate': `Pour estimer${NBSP}: à pied environ 4 à 5 km/h, à vélo 15 à 20 km/h, une voiture en localité 50 km/h, un Intercity 100 à 200 km/h.`,
    'qty.speed.summary.estimate.spoken': `Pour estimer${NBSP}: à pied environ 4 à 5 kilomètres par heure, à vélo 15 à 20, une voiture en localité 50, un Intercity 100 à 200 kilomètres par heure.`,
    'qty.speed.word.speed': 'vitesse',
    'qty.speed.word.speed.meaning':
      'La distance parcourue en une unité de temps, par exemple en km/h.',
    'qty.speed.word.speed.meaning.spoken':
      'La distance parcourue en une unité de temps, par exemple en kilomètres par heure.',
    'qty.speed.word.average': 'vitesse moyenne',
    'qty.speed.word.average.meaning':
      'Toute la distance divisée par toute la durée, même si on a été tantôt plus rapide, tantôt plus lent en route.',
    'qty.speed.word.distance': 'distance',
    'qty.speed.word.distance.meaning': 'Le chemin parcouru, par exemple en km.',
    'qty.speed.word.distance.meaning.spoken': 'Le chemin parcouru, par exemple en kilomètres.',
    'qty.speed.word.time': 'durée',
    'qty.speed.word.time.meaning': 'Le temps passé en route, en heures ou en minutes.',
    'qty.speed.word.kmh': 'km/h',
    'qty.speed.word.kmh.spoken': 'kilomètres par heure',
    'qty.speed.word.kmh.meaning': `Kilomètres par heure${NBSP}: kilomètres divisés par heures.`,
    'qty.speed.word.ms': 'm/s',
    'qty.speed.word.ms.spoken': 'mètres par seconde',
    'qty.speed.word.ms.meaning': `Mètres par seconde${NBSP}: pour les courses, le vent et en physique. 1 m/s = 3,6 km/h.`,
    'qty.speed.word.ms.meaning.spoken': `Mètres par seconde${NBSP}: pour les courses, le vent et en physique. 1 mètre par seconde fait 3,6 kilomètres par heure.`,
    'qty.speed.word.convert': 'convertir',
    'qty.speed.word.convert.meaning': 'Écrire la même vitesse dans une autre unité.',
    'qty.speed.use.everyday': 'Au quotidien',
    'qty.speed.use.badi': `La piscine est à {s}. À vélo, tu roules à environ {v}. Cela dure 12${NBSP}: 16 = 0,75 h, donc {t}.`,
    'qty.speed.use.badi.spoken':
      'La piscine est à {s}. À vélo, tu roules à environ {v}. Cela dure 12 divisé par 16 égale 0,75 heure, donc {t}.',
    'qty.speed.use.badi.slider': 'Vitesse en km/h',
    'qty.speed.use.badi.slider.spoken': 'Vitesse en kilomètres par heure',
    'qty.speed.use.badi.time': 'Durée du trajet pour 12 km',
    'qty.speed.use.badi.time.spoken': 'Durée du trajet pour 12 kilomètres',
    'qty.speed.use.hike':
      'Une famille prévoit une randonnée de {s} sur un chemin plat. En comptant environ {v}, il faut {t}, sans les pauses.',
    'qty.speed.use.hike.slider': 'Distance en km',
    'qty.speed.use.hike.slider.spoken': 'Distance en kilomètres',
    'qty.speed.use.hike.time': 'Durée de marche à 4 km/h',
    'qty.speed.use.hike.time.spoken': 'Durée de marche à 4 kilomètres par heure',
    'qty.speed.use.train.who': 'Une mécanicienne de locomotive',
    'qty.speed.use.train': `Elle parcourt un tronçon de {s} à {v}. Elle sait${NBSP}: cela dure un quart d’heure, donc {t}. Ainsi, elle respecte l’horaire.`,
    'qty.speed.use.truck.who': 'Un conducteur de véhicules lourds CFC',
    'qty.speed.use.truck':
      'Il planifie une tournée de {s}. Avec le trafic et les traversées de localités, il compte avec une moyenne de {v}. La durée de conduite est alors de {t}, sans les pauses.',
    'qty.speed.use.truck.slider': 'Moyenne en km/h',
    'qty.speed.use.truck.slider.spoken': 'Moyenne en kilomètres par heure',
    'qty.speed.use.truck.time': 'Durée de conduite pour 360 km',
    'qty.speed.use.truck.time.spoken': 'Durée de conduite pour 360 kilomètres',
    'qty.speed.use.wind.who': 'Une météorologue',
    'qty.speed.use.wind': `Les appareils de mesure indiquent souvent le vent en m/s, une alerte pour la population en km/h. {ms} font {kmh}${NBSP}: une tempête.`,
    'qty.speed.use.wind.spoken': `Les appareils de mesure indiquent souvent le vent en mètres par seconde, une alerte pour la population en kilomètres par heure. {ms} font {kmh}${NBSP}: une tempête.`,
    'qty.speed.use.wind.slider': 'Vent en m/s',
    'qty.speed.use.wind.slider.spoken': 'Vent en mètres par seconde',
    'qty.speed.use.wind.kmh': 'Vent en km/h',
    'qty.speed.use.wind.kmh.spoken': 'Vent en kilomètres par heure',
  },
  'it-CH': {
    'qty.speed.unit.km': 'km',
    'qty.speed.unit.kmh': 'km/h',
    'qty.speed.unit.h': 'h',
    'qty.speed.unit.min': 'min',
    'qty.speed.unit.ms': 'm/s',
    'qty.speed.q.km': '{v} km',
    'qty.speed.q.km.spoken': '{v, plural, one {# chilometro} other {# chilometri}}',
    'qty.speed.q.kmh': '{v} km/h',
    'qty.speed.q.kmh.spoken': '{v, plural, one {# chilometro} other {# chilometri}} all’ora',
    'qty.speed.q.h': '{v} h',
    'qty.speed.q.h.spoken': '{v, plural, one {# ora} other {# ore}}',
    'qty.speed.q.min': '{v} min',
    'qty.speed.q.min.spoken': '{v, plural, one {# minuto} other {# minuti}}',
    'qty.speed.q.m': '{v} m',
    'qty.speed.q.m.spoken': '{v, plural, one {# metro} other {# metri}}',
    'qty.speed.q.s': '{v} s',
    'qty.speed.q.s.spoken': '{v, plural, one {# secondo} other {# secondi}}',
    'qty.speed.q.ms': '{v} m/s',
    'qty.speed.q.ms.spoken': '{v, plural, one {# metro} other {# metri}} al secondo',
    'qty.speed.time.h': '{h} h',
    'qty.speed.time.h.spoken': '{h, plural, one {# ora} other {# ore}}',
    'qty.speed.time.min': '{m} min',
    'qty.speed.time.min.spoken': '{m, plural, one {# minuto} other {# minuti}}',
    'qty.speed.time.hmin': '{h} h {m} min',
    'qty.speed.time.hmin.spoken':
      '{h, plural, one {# ora} other {# ore}} e {m, plural, one {# minuto} other {# minuti}}',
    'qty.speed.calc.prompt.distance':
      '{ctx, select, hike {Un gruppo di escursionisti cammina} bike {Una ciclista pedala} car {Un’auto viaggia} other {Un treno viaggia}} per {t} a {v}. Quanto è lungo il percorso?',
    'qty.speed.calc.prompt.speed':
      '{ctx, select, hike {Un gruppo di escursionisti percorre} bike {Una ciclista percorre} car {Un’auto percorre} other {Un treno percorre}} {s} in {t}. Qual è la velocità media?',
    'qty.speed.calc.prompt.time':
      '{ctx, select, hike {Un gruppo di escursionisti percorre} bike {Una ciclista percorre} car {Un’auto percorre} other {Un treno percorre}} {s} a una velocità media di {v}. Quanto tempo ci vuole? {form, select, h {Indica la durata in ore.} min {Indica la durata in minuti.} other {Indica la durata in ore e minuti.}}',
    'qty.speed.calc.prompt.compare':
      '{ctx, select, hike {Due gruppi di escursionisti} bike {Due cicliste} car {Due auto} other {Due treni}} sono in viaggio. A percorre {sa} in {ta}, B {sb} in {tb}. Chi è più veloce in media?',
    'qty.speed.calc.option.a': 'A è più veloce.',
    'qty.speed.calc.option.b': 'B è più veloce.',
    'qty.speed.calc.option.same': 'Sono ugualmente veloci.',
    'qty.speed.calc.word.distance': 'Distanza',
    'qty.speed.calc.word.time': 'Durata',
    'qty.speed.calc.word.who': 'Chi',
    'qty.speed.calc.hint.per-hour': '{v} significa: {km} in un’ora.',
    'qty.speed.calc.hint.hours': '{t} sono {th}.',
    'qty.speed.calc.hint.whole-hours':
      'In {t} si percorre questa distanza tante volte quante sono le ore.',
    'qty.speed.calc.hint.speed':
      'La velocità in km/h indica i chilometri all’ora. Dividi la distanza per la durata in ore.',
    'qty.speed.calc.hint.speed.spoken':
      'La velocità in chilometri all’ora significa: quanti chilometri in un’ora? Dividi la distanza per la durata in ore.',
    'qty.speed.calc.hint.minutes':
      '{t} sono {T}. Calcola prima quanta strada si fa in {g}, poi in 60 minuti.',
    'qty.speed.calc.hint.time': 'Dividi la distanza per la velocità.',
    'qty.speed.calc.hint.time-estimate':
      'In un’ora si percorrono {v}. Quante ore o quanti minuti servono per {s}?',
    'qty.speed.calc.hint.compare': 'Calcola per entrambi quanta strada fanno in un’ora.',
    'qty.speed.calc.hint.compare-minutes':
      'Calcola con i minuti: A impiega {ta} minuti, B {tb} minuti. Un’ora ha 60 minuti.',
    'qty.speed.calc.feedback.minutes-as-decimal':
      'Un’ora ha 60 minuti, non 100. Per questo {t} non sono {wrong}. Converti bene i minuti in ore oppure calcola con i minuti.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare':
      'Un’ora ha 60 minuti, non 100: 1 h 30 min sono 1,5 h, non 1,3 h. Converti bene le durate oppure calcola con i minuti.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare.spoken':
      'Un’ora ha 60 minuti, non 100: 1 ora e 30 minuti sono 1,5 ore, non 1,3 ore. Converti bene le durate oppure calcola con i minuti.',
    'qty.speed.calc.feedback.minutes-as-hours':
      '{t} sono meno di un’ora. Converti prima in ore: {t} sono {th}.',
    'qty.speed.calc.feedback.multiplied':
      'km/h significa chilometri all’ora: distanza diviso durata. Qui si divide, non si moltiplica.',
    'qty.speed.calc.feedback.multiplied.spoken':
      'Chilometri all’ora significa: distanza diviso durata. Qui si divide, non si moltiplica.',
    'qty.speed.calc.feedback.divided-wrong-way':
      'Dividi la distanza per la durata, non la durata per la distanza. Così ottieni chilometri all’ora.',
    'qty.speed.calc.feedback.divided-wrong-way-time':
      'Dividi la distanza per la velocità: {s} diviso {v}. Stima: se la distanza è più lunga di {v}, ci vuole più di un’ora.',
    'qty.speed.calc.feedback.time-as-decimal-h':
      'Nella casella vanno le ore come numero decimale. {t} sono {th}, non {wrong} h: un’ora ha 60 minuti, non 100.',
    'qty.speed.calc.feedback.time-as-decimal-h.spoken':
      'Nella casella vanno le ore come numero decimale. {t} sono {th}, non {wrong} ore: un’ora ha 60 minuti, non 100.',
    'qty.speed.calc.feedback.time-as-decimal-min':
      '{th} non sono {wrong}: le cifre dopo la virgola non sono minuti. Un’ora ha 60 minuti, quindi {th} sono esattamente {t}.',
    'qty.speed.calc.step.to-hours': '{t} sono {th}.',
    'qty.speed.calc.step.to-minutes': 'Converti la durata in minuti: {t} sono {T}.',
    'qty.speed.calc.step.per-hour': '{v} significa: in un’ora si percorrono {km}.',
    'qty.speed.calc.step.multiply': 'Moltiplica per la durata in ore: {eq}.',
    'qty.speed.calc.step.result-distance': 'In {t} il percorso è lungo {s}.',
    'qty.speed.calc.step.speed-rule':
      'La velocità in km/h significa: quanti chilometri in un’ora? Dividi la distanza per la durata in ore.',
    'qty.speed.calc.step.speed-rule.spoken':
      'La velocità in chilometri all’ora significa: quanti chilometri in un’ora? Dividi la distanza per la durata in ore.',
    'qty.speed.calc.step.divide': 'Dividi: {eq}.',
    'qty.speed.calc.step.minutes-down': 'In {g}: {eq}, quindi {km}.',
    'qty.speed.calc.step.minutes-up': 'In 60 minuti: {eq}, quindi {km}.',
    'qty.speed.calc.step.result-speed': 'La velocità media è {v}.',
    'qty.speed.calc.step.time-rule':
      '{v} significa: {km} in un’ora. Dividi la distanza per la velocità.',
    'qty.speed.calc.step.divide-time': 'Dividi: {eq}.',
    'qty.speed.calc.step.time-minutes':
      'Distanza diviso velocità dà la durata in ore. Per 60 dà i minuti: {eq}, quindi {T}.',
    'qty.speed.calc.step.split': '{T} sono {h} e {m, plural, one {# minuto} other {# minuti}}.',
    'qty.speed.calc.step.result-time': 'La durata è {t}.',
    'qty.speed.calc.step.compare-rule':
      'Calcola la velocità di entrambi: quanta strada fanno in 60 minuti?',
    'qty.speed.calc.step.compare-trip': '{who}: {s} in {T}. In 60 minuti: {eq}, quindi {v}.',
    'qty.speed.calc.step.compare-a': '{va} è più di {vb}: A è più veloce.',
    'qty.speed.calc.step.compare-b': '{vb} è più di {va}: B è più veloce.',
    'qty.speed.calc.step.compare-same': 'Entrambi vanno a {va}: sono ugualmente veloci.',
    'qty.speed.convert.prompt.ms-kmh': 'Converti {x} in km/h.',
    'qty.speed.convert.prompt.ms-kmh.spoken': 'Converti {x} in chilometri all’ora.',
    'qty.speed.convert.prompt.kmh-ms': 'Converti {x} in m/s.',
    'qty.speed.convert.prompt.kmh-ms.spoken': 'Converti {x} in metri al secondo.',
    'qty.speed.convert.prompt.run':
      '{mover, select, run {Una podista} swim {Un nuotatore} other {Una ciclista}} percorre {d} in {sec}. Quanto è veloce in km/h?',
    'qty.speed.convert.prompt.run.spoken':
      '{mover, select, run {Una podista} swim {Un nuotatore} other {Una ciclista}} percorre {d} in {sec}. Quanto è veloce in chilometri all’ora?',
    'qty.speed.convert.prompt.compare':
      '{animal, select, cheetah {Un ghepardo} horse {Un cavallo} hare {Una lepre} other {Uno struzzo}} può correre a circa {x}. {vehicle, select, car {Un’auto} other {Un treno}} viaggia a {ms}. Chi è più veloce?',
    'qty.speed.convert.option.animal':
      '{animal, select, cheetah {Il ghepardo} horse {Il cavallo} hare {La lepre} other {Lo struzzo}}',
    'qty.speed.convert.option.vehicle': '{vehicle, select, car {L’auto} other {Il treno}}',
    'qty.speed.convert.option.same': 'Sono ugualmente veloci.',
    'qty.speed.convert.step.run': 'Dividi la distanza per la durata: {eq}, quindi {v}.',
    'qty.speed.convert.step.factor':
      '1 m/s significa 1 m ogni secondo. Un’ora ha 3600 secondi: 3600 m = 3,6 km. Quindi 1 m/s = 3,6 km/h.',
    'qty.speed.convert.step.factor.spoken':
      '1 metro al secondo significa 1 metro ogni secondo. Un’ora ha 3600 secondi: 3600 metri sono 3,6 chilometri. Quindi 1 metro al secondo è uguale a 3,6 chilometri all’ora.',
    'qty.speed.convert.step.multiply': 'Da m/s a km/h: per 3,6. {eq}, quindi {v}.',
    'qty.speed.convert.step.multiply.spoken':
      'Da metri al secondo a chilometri all’ora: per 3,6. {eq}, quindi {v}.',
    'qty.speed.convert.step.divide': 'Da km/h a m/s: diviso 3,6. {eq}, quindi {v}.',
    'qty.speed.convert.step.divide.spoken':
      'Da chilometri all’ora a metri al secondo: diviso 3,6. {eq}, quindi {v}.',
    'qty.speed.convert.step.check-smaller':
      'Attenzione: in m/s il numero è più piccolo che in km/h. Per confronto: 36 km/h = 10 m/s.',
    'qty.speed.convert.step.check-smaller.spoken':
      'Attenzione: in metri al secondo il numero è più piccolo che in chilometri all’ora. Per confronto: 36 chilometri all’ora sono 10 metri al secondo.',
    'qty.speed.convert.step.same-unit':
      'Si può confrontare solo nella stessa unità. Converti i m/s in km/h.',
    'qty.speed.convert.step.same-unit.spoken':
      'Si può confrontare solo nella stessa unità. Converti i metri al secondo in chilometri all’ora.',
    'qty.speed.convert.step.compare-animal':
      '{x} è più di {v}: {animal, select, cheetah {il ghepardo} horse {il cavallo} hare {la lepre} other {lo struzzo}} è più veloce.',
    'qty.speed.convert.step.compare-vehicle':
      '{v} è più di {x}: {vehicle, select, car {l’auto} other {il treno}} è più veloce.',
    'qty.speed.convert.step.compare-same': 'Entrambi raggiungono {x}: sono ugualmente veloci.',
    'qty.speed.convert.hint.factor': '1 m/s = 3,6 km/h. Ricorda: 10 m/s = 36 km/h.',
    'qty.speed.convert.hint.factor.spoken':
      '1 metro al secondo sono 3,6 chilometri all’ora. Ricorda: 10 metri al secondo sono 36 chilometri all’ora.',
    'qty.speed.convert.hint.run': 'Calcola prima i metri al secondo, poi per 3,6.',
    'qty.speed.convert.hint.run.spoken': 'Calcola prima i metri al secondo, poi per 3,6.',
    'qty.speed.convert.hint.smaller': 'In m/s il numero è più piccolo: dividi per 3,6.',
    'qty.speed.convert.hint.smaller.spoken':
      'In metri al secondo il numero è più piccolo: dividi per 3,6.',
    'qty.speed.convert.hint.larger': 'In km/h il numero è più grande: moltiplica per 3,6.',
    'qty.speed.convert.hint.larger.spoken':
      'In chilometri all’ora il numero è più grande: moltiplica per 3,6.',
    'qty.speed.convert.feedback.wrong-direction-ms':
      'In m/s il numero è più piccolo che in km/h. Dividi per 3,6 invece di moltiplicare.',
    'qty.speed.convert.feedback.wrong-direction-ms.spoken':
      'In metri al secondo il numero è più piccolo che in chilometri all’ora. Dividi per 3,6 invece di moltiplicare.',
    'qty.speed.convert.feedback.wrong-direction-kmh':
      'In km/h il numero è più grande che in m/s. Moltiplica i m/s per 3,6 invece di dividere.',
    'qty.speed.convert.feedback.wrong-direction-kmh.spoken':
      'In chilometri all’ora il numero è più grande che in metri al secondo. Moltiplica per 3,6 invece di dividere.',
    'qty.speed.convert.feedback.by-60':
      'Un’ora ha 3600 secondi, non 60. E 1 km sono 1000 m. Insieme danno il fattore 3,6.',
    'qty.speed.convert.feedback.by-60.spoken':
      'Un’ora ha 3600 secondi, non 60. E 1 chilometro sono 1000 metri. Insieme danno il fattore 3,6.',
    'qty.speed.convert.feedback.length-only':
      'Hai convertito solo la lunghezza, non il tempo. Da km a m è per 1000, ma un’ora ha anche 3600 secondi: dividi ancora per 3600.',
    'qty.speed.convert.feedback.length-only.spoken':
      'Hai convertito solo la lunghezza, non il tempo. Da chilometri a metri è per 1000, ma un’ora ha anche 3600 secondi: dividi ancora per 3600.',
    'qty.speed.lesson.per-hour':
      '80 km/h significa: chi continua così, dopo un’ora ha fatto 80 km. Dopo mezz’ora 40 km, dopo due ore 160 km.',
    'qty.speed.lesson.per-hour.spoken':
      '80 chilometri all’ora significa: chi continua così, dopo un’ora ha fatto 80 chilometri. Dopo mezz’ora 40 chilometri, dopo due ore 160 chilometri.',
    'qty.speed.lesson.formulas':
      'Distanza = velocità per durata. Al contrario: velocità = distanza diviso durata, e durata = distanza diviso velocità. La durata sempre in ore, se la velocità è in km/h.',
    'qty.speed.lesson.formulas.spoken':
      'Distanza uguale velocità per durata. Al contrario: velocità uguale distanza diviso durata, e durata uguale distanza diviso velocità. La durata sempre in ore, se la velocità è in chilometri all’ora.',
    'qty.speed.lesson.minutes':
      'Un’ora ha 60 minuti, non 100. Mezz’ora sono 30 min e 0,5 h. Quindi 1 h 30 min sono esattamente 1,5 h, non 1,3 h.',
    'qty.speed.lesson.minutes.spoken':
      'Un’ora ha 60 minuti, non 100. Mezz’ora sono 30 minuti e 0,5 ore. Quindi 1 ora e 30 minuti sono esattamente 1,5 ore, non 1,3 ore.',
    'qty.speed.lesson.minute-route':
      'Con 20 o 40 minuti conviene calcolare con i minuti: 24 km in 1 h 20 min, cioè in 80 min. In 20 min sono 6 km, in 60 min il triplo: 18 km. Sono 18 km/h.',
    'qty.speed.lesson.minute-route.spoken':
      'Con 20 o 40 minuti conviene calcolare con i minuti: 24 chilometri in 1 ora e 20 minuti, cioè in 80 minuti. In 20 minuti sono 6 chilometri, in 60 minuti il triplo: 18 chilometri. Sono 18 chilometri all’ora.',
    'qty.speed.lesson.factor':
      'In un secondo 10 m: in un’ora sono 3600 volte 10 m = 36 km. Quindi 10 m/s = 36 km/h. Da m/s a km/h per 3,6, al contrario diviso 3,6.',
    'qty.speed.lesson.factor.spoken':
      'In un secondo 10 metri: in un’ora sono 3600 volte 10 metri, cioè 36 chilometri. Quindi 10 metri al secondo sono 36 chilometri all’ora. Da metri al secondo a chilometri all’ora per 3,6, al contrario diviso 3,6.',
    'qty.speed.summary.h-speed': 'La distanza in un’ora',
    'qty.speed.summary.speed':
      'La velocità dice quanta strada si fa in un’unità di tempo. 80 km/h significa: 80 km in un’ora. In un viaggio vero è la velocità media.',
    'qty.speed.summary.speed.spoken':
      'La velocità dice quanta strada si fa in un’unità di tempo. 80 chilometri all’ora significa: 80 chilometri in un’ora. In un viaggio vero è la velocità media.',
    'qty.speed.summary.speed-picture': 'A 80 km/h: 40 km in 30 min, 160 km in 2 h.',
    'qty.speed.summary.speed-picture.spoken':
      'A 80 chilometri all’ora: 40 chilometri in 30 minuti, 160 chilometri in 2 ore.',
    'qty.speed.summary.formulas':
      'Distanza s, velocità v, durata t: distanza = velocità per durata. Da qui seguono le altre due formule.',
    'qty.speed.summary.h-minutes': 'I minuti non sono decimali',
    'qty.speed.summary.minutes':
      'Un’ora ha 60 minuti: 15 min = 0,25 h, 30 min = 0,5 h, 45 min = 0,75 h. Con 20 o 40 min calcola con i minuti.',
    'qty.speed.summary.minutes.spoken':
      'Un’ora ha 60 minuti: 15 minuti sono 0,25 ore, 30 minuti sono 0,5 ore, 45 minuti sono 0,75 ore. Con 20 o 40 minuti calcola con i minuti.',
    'qty.speed.summary.h-convert': 'km/h e m/s',
    'qty.speed.summary.h-convert.spoken': 'Chilometri all’ora e metri al secondo',
    'qty.speed.summary.convert':
      'Da m/s a km/h per 3,6, da km/h a m/s diviso 3,6. Il numero in km/h è sempre il più grande. Ricorda: 10 m/s = 36 km/h.',
    'qty.speed.summary.convert.spoken':
      'Da metri al secondo a chilometri all’ora per 3,6, al contrario diviso 3,6. Il numero in chilometri all’ora è sempre il più grande. Ricorda: 10 metri al secondo sono 36 chilometri all’ora.',
    'qty.speed.summary.estimate':
      'Per stimare: a piedi circa da 4 a 5 km/h, in bici da 15 a 20 km/h, un’auto in paese 50 km/h, un Intercity da 100 a 200 km/h.',
    'qty.speed.summary.estimate.spoken':
      'Per stimare: a piedi circa da 4 a 5 chilometri all’ora, in bici da 15 a 20, un’auto in paese 50, un Intercity da 100 a 200 chilometri all’ora.',
    'qty.speed.word.speed': 'velocità',
    'qty.speed.word.speed.meaning':
      'Quanta strada si fa in un’unità di tempo, per esempio in km/h.',
    'qty.speed.word.speed.meaning.spoken':
      'Quanta strada si fa in un’unità di tempo, per esempio in chilometri all’ora.',
    'qty.speed.word.average': 'velocità media',
    'qty.speed.word.average.meaning':
      'Tutta la distanza divisa per tutta la durata, anche se lungo il percorso si è andati a volte più veloci e a volte più lenti.',
    'qty.speed.word.distance': 'distanza',
    'qty.speed.word.distance.meaning': 'Il percorso che si fa, per esempio in km.',
    'qty.speed.word.distance.meaning.spoken': 'Il percorso che si fa, per esempio in chilometri.',
    'qty.speed.word.time': 'durata',
    'qty.speed.word.time.meaning': 'Quanto tempo si è in viaggio, in ore o in minuti.',
    'qty.speed.word.kmh': 'km/h',
    'qty.speed.word.kmh.spoken': 'chilometri all’ora',
    'qty.speed.word.kmh.meaning': 'Chilometri all’ora: chilometri diviso ore.',
    'qty.speed.word.ms': 'm/s',
    'qty.speed.word.ms.spoken': 'metri al secondo',
    'qty.speed.word.ms.meaning':
      'Metri al secondo: per le corse, il vento e in fisica. 1 m/s = 3,6 km/h.',
    'qty.speed.word.ms.meaning.spoken':
      'Metri al secondo: per le corse, il vento e in fisica. 1 metro al secondo sono 3,6 chilometri all’ora.',
    'qty.speed.word.convert': 'convertire',
    'qty.speed.word.convert.meaning': 'Scrivere la stessa velocità in un’altra unità.',
    'qty.speed.use.everyday': 'Nella vita di tutti i giorni',
    'qty.speed.use.badi':
      'La piscina è a {s}. In bici vai a circa {v}. Ci vogliono 12 : 16 = 0,75 h, cioè {t}.',
    'qty.speed.use.badi.spoken':
      'La piscina è a {s}. In bici vai a circa {v}. Ci vogliono 12 diviso 16 uguale 0,75 ore, cioè {t}.',
    'qty.speed.use.badi.slider': 'Velocità in km/h',
    'qty.speed.use.badi.slider.spoken': 'Velocità in chilometri all’ora',
    'qty.speed.use.badi.time': 'Tempo di viaggio per 12 km',
    'qty.speed.use.badi.time.spoken': 'Tempo di viaggio per 12 chilometri',
    'qty.speed.use.hike':
      'Una famiglia pianifica un’escursione di {s} su un sentiero pianeggiante. Contando circa {v}, servono {t}, senza pause.',
    'qty.speed.use.hike.slider': 'Distanza in km',
    'qty.speed.use.hike.slider.spoken': 'Distanza in chilometri',
    'qty.speed.use.hike.time': 'Tempo di marcia a 4 km/h',
    'qty.speed.use.hike.time.spoken': 'Tempo di marcia a 4 chilometri all’ora',
    'qty.speed.use.train.who': 'Una macchinista',
    'qty.speed.use.train':
      'Percorre un tratto di {s} a {v}. Sa che ci vuole un quarto d’ora, cioè {t}. Così rispetta l’orario.',
    'qty.speed.use.truck.who': 'Un autista di veicoli pesanti AFC',
    'qty.speed.use.truck':
      'Pianifica un giro di {s}. Con il traffico e gli attraversamenti dei paesi conta su una media di {v}. Il tempo di guida è allora {t}, senza pause.',
    'qty.speed.use.truck.slider': 'Media in km/h',
    'qty.speed.use.truck.slider.spoken': 'Media in chilometri all’ora',
    'qty.speed.use.truck.time': 'Tempo di guida per 360 km',
    'qty.speed.use.truck.time.spoken': 'Tempo di guida per 360 chilometri',
    'qty.speed.use.wind.who': 'Una meteorologa',
    'qty.speed.use.wind':
      'Gli strumenti di misura danno spesso il vento in m/s, un’allerta per la popolazione in km/h. {ms} sono {kmh}: una tempesta.',
    'qty.speed.use.wind.spoken':
      'Gli strumenti di misura danno spesso il vento in metri al secondo, un’allerta per la popolazione in chilometri all’ora. {ms} sono {kmh}: una tempesta.',
    'qty.speed.use.wind.slider': 'Vento in m/s',
    'qty.speed.use.wind.slider.spoken': 'Vento in metri al secondo',
    'qty.speed.use.wind.kmh': 'Vento in km/h',
    'qty.speed.use.wind.kmh.spoken': 'Vento in chilometri all’ora',
  },
  en: {
    'qty.speed.unit.km': 'km',
    'qty.speed.unit.kmh': 'km/h',
    'qty.speed.unit.h': 'h',
    'qty.speed.unit.min': 'min',
    'qty.speed.unit.ms': 'm/s',
    'qty.speed.q.km': '{v} km',
    'qty.speed.q.km.spoken': '{v, plural, one {# kilometre} other {# kilometres}}',
    'qty.speed.q.kmh': '{v} km/h',
    'qty.speed.q.kmh.spoken': '{v, plural, one {# kilometre} other {# kilometres}} per hour',
    'qty.speed.q.h': '{v} h',
    'qty.speed.q.h.spoken': '{v, plural, one {# hour} other {# hours}}',
    'qty.speed.q.min': '{v} min',
    'qty.speed.q.min.spoken': '{v, plural, one {# minute} other {# minutes}}',
    'qty.speed.q.m': '{v} m',
    'qty.speed.q.m.spoken': '{v, plural, one {# metre} other {# metres}}',
    'qty.speed.q.s': '{v} s',
    'qty.speed.q.s.spoken': '{v, plural, one {# second} other {# seconds}}',
    'qty.speed.q.ms': '{v} m/s',
    'qty.speed.q.ms.spoken': '{v, plural, one {# metre} other {# metres}} per second',
    'qty.speed.time.h': '{h} h',
    'qty.speed.time.h.spoken': '{h, plural, one {# hour} other {# hours}}',
    'qty.speed.time.min': '{m} min',
    'qty.speed.time.min.spoken': '{m, plural, one {# minute} other {# minutes}}',
    'qty.speed.time.hmin': '{h} h {m} min',
    'qty.speed.time.hmin.spoken':
      '{h, plural, one {# hour} other {# hours}} {m, plural, one {# minute} other {# minutes}}',
    'qty.speed.calc.prompt.distance':
      '{ctx, select, hike {A hiking group walks} bike {A cyclist rides} car {A car drives} other {A train travels}} for {t} at {v}. How far does it go?',
    'qty.speed.calc.prompt.speed':
      '{ctx, select, hike {A hiking group walks} bike {A cyclist rides} car {A car drives} other {A train travels}} {s} in {t}. What is the average speed?',
    'qty.speed.calc.prompt.time':
      '{ctx, select, hike {A hiking group walks} bike {A cyclist rides} car {A car drives} other {A train travels}} {s} at an average of {v}. How long does it take? {form, select, h {Give the time in hours.} min {Give the time in minutes.} other {Give the time in hours and minutes.}}',
    'qty.speed.calc.prompt.compare':
      '{ctx, select, hike {Two hiking groups} bike {Two cyclists} car {Two cars} other {Two trains}} are on their way. A covers {sa} in {ta}, B covers {sb} in {tb}. Who is faster on average?',
    'qty.speed.calc.option.a': 'A is faster.',
    'qty.speed.calc.option.b': 'B is faster.',
    'qty.speed.calc.option.same': 'Both are equally fast.',
    'qty.speed.calc.word.distance': 'Distance',
    'qty.speed.calc.word.time': 'Time',
    'qty.speed.calc.word.who': 'Who',
    'qty.speed.calc.hint.per-hour': '{v} means {km} in one hour.',
    'qty.speed.calc.hint.hours': '{t} is {th}.',
    'qty.speed.calc.hint.whole-hours': 'In {t} you get that far once for every hour.',
    'qty.speed.calc.hint.speed':
      'Speed in km/h means kilometres per hour. Divide the distance by the time in hours.',
    'qty.speed.calc.hint.speed.spoken':
      'Speed in kilometres per hour means: how many kilometres in one hour? Divide the distance by the time in hours.',
    'qty.speed.calc.hint.minutes':
      '{t} is {T}. First work out how far you get in {g}, then in 60 minutes.',
    'qty.speed.calc.hint.time': 'Divide the distance by the speed.',
    'qty.speed.calc.hint.time-estimate':
      'In one hour you cover {v}. How many hours or minutes do you need for {s}?',
    'qty.speed.calc.hint.compare': 'For both, work out how far they get in one hour.',
    'qty.speed.calc.hint.compare-minutes':
      'Work in minutes: A takes {ta} minutes, B {tb} minutes. An hour has 60 minutes.',
    'qty.speed.calc.feedback.minutes-as-decimal':
      'An hour has 60 minutes, not 100. So {t} is not {wrong}. Convert the minutes to hours correctly, or work in minutes.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare':
      'An hour has 60 minutes, not 100: 1 h 30 min is 1.5 h, not 1.3 h. Convert the times correctly, or work in minutes.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare.spoken':
      'An hour has 60 minutes, not 100: 1 hour 30 minutes is 1.5 hours, not 1.3 hours. Convert the times correctly, or work in minutes.',
    'qty.speed.calc.feedback.minutes-as-hours':
      '{t} is less than an hour. First convert to hours: {t} is {th}.',
    'qty.speed.calc.feedback.multiplied':
      'km/h means kilometres per hour: distance divided by time. Divide here, do not multiply.',
    'qty.speed.calc.feedback.multiplied.spoken':
      'Kilometres per hour means distance divided by time. Divide here, do not multiply.',
    'qty.speed.calc.feedback.divided-wrong-way':
      'Divide the distance by the time, not the time by the distance. That gives kilometres per hour.',
    'qty.speed.calc.feedback.divided-wrong-way-time':
      'Divide the distance by the speed: {s} divided by {v}. Estimate: if the distance is longer than {v}, it takes more than an hour.',
    'qty.speed.calc.feedback.time-as-decimal-h':
      'The box wants hours as a decimal. {t} is {th}, not {wrong} h: an hour has 60 minutes, not 100.',
    'qty.speed.calc.feedback.time-as-decimal-h.spoken':
      'The box wants hours as a decimal. {t} is {th}, not {wrong} hours: an hour has 60 minutes, not 100.',
    'qty.speed.calc.feedback.time-as-decimal-min':
      '{th} is not {wrong}: the digits after the point are not minutes. An hour has 60 minutes, so {th} is exactly {t}.',
    'qty.speed.calc.step.to-hours': '{t} is {th}.',
    'qty.speed.calc.step.to-minutes': 'Convert the time to minutes: {t} is {T}.',
    'qty.speed.calc.step.per-hour': '{v} means: in one hour you get {km} further.',
    'qty.speed.calc.step.multiply': 'Multiply by the time in hours: {eq}.',
    'qty.speed.calc.step.result-distance': 'In {t} the distance is {s}.',
    'qty.speed.calc.step.speed-rule':
      'Speed in km/h means: how many kilometres in one hour? Divide the distance by the time in hours.',
    'qty.speed.calc.step.speed-rule.spoken':
      'Speed in kilometres per hour means: how many kilometres in one hour? Divide the distance by the time in hours.',
    'qty.speed.calc.step.divide': 'Divide: {eq}.',
    'qty.speed.calc.step.minutes-down': 'In {g}: {eq}, so {km}.',
    'qty.speed.calc.step.minutes-up': 'In 60 minutes: {eq}, so {km}.',
    'qty.speed.calc.step.result-speed': 'The average speed is {v}.',
    'qty.speed.calc.step.time-rule':
      '{v} means {km} in one hour. Divide the distance by the speed.',
    'qty.speed.calc.step.divide-time': 'Divide: {eq}.',
    'qty.speed.calc.step.time-minutes':
      'Distance divided by speed gives the time in hours. Times 60 gives the minutes: {eq}, so {T}.',
    'qty.speed.calc.step.split': '{T} is {h} and {m, plural, one {# minute} other {# minutes}}.',
    'qty.speed.calc.step.result-time': 'It takes {t}.',
    'qty.speed.calc.step.compare-rule':
      'Work out the speed of both: how far do they get in 60 minutes?',
    'qty.speed.calc.step.compare-trip': '{who}: {s} in {T}. In 60 minutes: {eq}, so {v}.',
    'qty.speed.calc.step.compare-a': '{va} is more than {vb}: A is faster.',
    'qty.speed.calc.step.compare-b': '{vb} is more than {va}: B is faster.',
    'qty.speed.calc.step.compare-same': 'Both travel at {va}: they are equally fast.',
    'qty.speed.convert.prompt.ms-kmh': 'Convert {x} to km/h.',
    'qty.speed.convert.prompt.ms-kmh.spoken': 'Convert {x} to kilometres per hour.',
    'qty.speed.convert.prompt.kmh-ms': 'Convert {x} to m/s.',
    'qty.speed.convert.prompt.kmh-ms.spoken': 'Convert {x} to metres per second.',
    'qty.speed.convert.prompt.run':
      '{mover, select, run {A runner} swim {A swimmer} other {A cyclist}} covers {d} in {sec}. How fast is that in km/h?',
    'qty.speed.convert.prompt.run.spoken':
      '{mover, select, run {A runner} swim {A swimmer} other {A cyclist}} covers {d} in {sec}. How fast is that in kilometres per hour?',
    'qty.speed.convert.prompt.compare':
      '{animal, select, cheetah {A cheetah} horse {A horse} hare {A hare} other {An ostrich}} can run at about {x}. {vehicle, select, car {A car} other {A train}} travels at {ms}. Which is faster?',
    'qty.speed.convert.option.animal':
      '{animal, select, cheetah {The cheetah} horse {The horse} hare {The hare} other {The ostrich}}',
    'qty.speed.convert.option.vehicle': '{vehicle, select, car {The car} other {The train}}',
    'qty.speed.convert.option.same': 'Both are equally fast.',
    'qty.speed.convert.step.run': 'Divide the distance by the time: {eq}, so {v}.',
    'qty.speed.convert.step.factor':
      '1 m/s means 1 m every second. An hour has 3600 seconds: 3600 m = 3.6 km. So 1 m/s = 3.6 km/h.',
    'qty.speed.convert.step.factor.spoken':
      '1 metre per second means 1 metre every second. An hour has 3600 seconds: 3600 metres are 3.6 kilometres. So 1 metre per second is 3.6 kilometres per hour.',
    'qty.speed.convert.step.multiply': 'From m/s to km/h: times 3.6. {eq}, so {v}.',
    'qty.speed.convert.step.multiply.spoken':
      'From metres per second to kilometres per hour: times 3.6. {eq}, so {v}.',
    'qty.speed.convert.step.divide': 'From km/h to m/s: divided by 3.6. {eq}, so {v}.',
    'qty.speed.convert.step.divide.spoken':
      'From kilometres per hour to metres per second: divided by 3.6. {eq}, so {v}.',
    'qty.speed.convert.step.check-smaller':
      'Note: in m/s the number is smaller than in km/h. For comparison: 36 km/h = 10 m/s.',
    'qty.speed.convert.step.check-smaller.spoken':
      'Note: in metres per second the number is smaller than in kilometres per hour. For comparison: 36 kilometres per hour are 10 metres per second.',
    'qty.speed.convert.step.same-unit':
      'You can only compare in the same unit. Convert the m/s to km/h.',
    'qty.speed.convert.step.same-unit.spoken':
      'You can only compare in the same unit. Convert the metres per second to kilometres per hour.',
    'qty.speed.convert.step.compare-animal':
      '{x} is more than {v}: {animal, select, cheetah {the cheetah} horse {the horse} hare {the hare} other {the ostrich}} is faster.',
    'qty.speed.convert.step.compare-vehicle':
      '{v} is more than {x}: {vehicle, select, car {the car} other {the train}} is faster.',
    'qty.speed.convert.step.compare-same': 'Both reach {x}: they are equally fast.',
    'qty.speed.convert.hint.factor': '1 m/s = 3.6 km/h. Remember: 10 m/s = 36 km/h.',
    'qty.speed.convert.hint.factor.spoken':
      '1 metre per second is 3.6 kilometres per hour. Remember: 10 metres per second are 36 kilometres per hour.',
    'qty.speed.convert.hint.run': 'First work out the metres per second, then multiply by 3.6.',
    'qty.speed.convert.hint.run.spoken':
      'First work out the metres per second, then multiply by 3.6.',
    'qty.speed.convert.hint.smaller': 'In m/s the number is smaller: divide by 3.6.',
    'qty.speed.convert.hint.smaller.spoken':
      'In metres per second the number is smaller: divide by 3.6.',
    'qty.speed.convert.hint.larger': 'In km/h the number is larger: multiply by 3.6.',
    'qty.speed.convert.hint.larger.spoken':
      'In kilometres per hour the number is larger: multiply by 3.6.',
    'qty.speed.convert.feedback.wrong-direction-ms':
      'In m/s the number is smaller than in km/h. Divide by 3.6 instead of multiplying.',
    'qty.speed.convert.feedback.wrong-direction-ms.spoken':
      'In metres per second the number is smaller than in kilometres per hour. Divide by 3.6 instead of multiplying.',
    'qty.speed.convert.feedback.wrong-direction-kmh':
      'In km/h the number is larger than in m/s. Multiply the m/s by 3.6 instead of dividing.',
    'qty.speed.convert.feedback.wrong-direction-kmh.spoken':
      'In kilometres per hour the number is larger than in metres per second. Multiply by 3.6 instead of dividing.',
    'qty.speed.convert.feedback.by-60':
      'An hour has 3600 seconds, not 60. And 1 km is 1000 m. Together that gives the factor 3.6.',
    'qty.speed.convert.feedback.by-60.spoken':
      'An hour has 3600 seconds, not 60. And 1 kilometre is 1000 metres. Together that gives the factor 3.6.',
    'qty.speed.convert.feedback.length-only':
      'You converted only the length, not the time. km to m is times 1000, but an hour also has 3600 seconds: divide by 3600 as well.',
    'qty.speed.convert.feedback.length-only.spoken':
      'You converted only the length, not the time. Kilometres to metres is times 1000, but an hour also has 3600 seconds: divide by 3600 as well.',
    'qty.speed.lesson.per-hour':
      '80 km/h means: if you keep going, you are 80 km further after one hour. After half an hour 40 km, after two hours 160 km.',
    'qty.speed.lesson.per-hour.spoken':
      '80 kilometres per hour means: if you keep going, you are 80 kilometres further after one hour. After half an hour 40 kilometres, after two hours 160 kilometres.',
    'qty.speed.lesson.formulas':
      'Distance = speed times time. The other way round: speed = distance divided by time, and time = distance divided by speed. Always use the time in hours when the speed is in km/h.',
    'qty.speed.lesson.formulas.spoken':
      'Distance equals speed times time. The other way round: speed equals distance divided by time, and time equals distance divided by speed. Always use the time in hours when the speed is in kilometres per hour.',
    'qty.speed.lesson.minutes':
      'An hour has 60 minutes, not 100. Half an hour is 30 min and 0.5 h. So 1 h 30 min is exactly 1.5 h, not 1.3 h.',
    'qty.speed.lesson.minutes.spoken':
      'An hour has 60 minutes, not 100. Half an hour is 30 minutes and 0.5 hours. So 1 hour 30 minutes is exactly 1.5 hours, not 1.3 hours.',
    'qty.speed.lesson.minute-route':
      'With 20 or 40 minutes it is easier to work in minutes: 24 km in 1 h 20 min, that is in 80 min. In 20 min it is 6 km, in 60 min three times as much: 18 km. That is 18 km/h.',
    'qty.speed.lesson.minute-route.spoken':
      'With 20 or 40 minutes it is easier to work in minutes: 24 kilometres in 1 hour 20 minutes, that is in 80 minutes. In 20 minutes it is 6 kilometres, in 60 minutes three times as much: 18 kilometres. That is 18 kilometres per hour.',
    'qty.speed.lesson.factor':
      '10 m in one second: in one hour that is 3600 times 10 m = 36 km. So 10 m/s = 36 km/h. From m/s to km/h times 3.6, back divided by 3.6.',
    'qty.speed.lesson.factor.spoken':
      '10 metres in one second: in one hour that is 3600 times 10 metres, which is 36 kilometres. So 10 metres per second are 36 kilometres per hour. From metres per second to kilometres per hour times 3.6, back divided by 3.6.',
    'qty.speed.summary.h-speed': 'Distance in one hour',
    'qty.speed.summary.speed':
      'Speed tells how far you get in one unit of time. 80 km/h means 80 km in one hour. On a real trip this is the average speed.',
    'qty.speed.summary.speed.spoken':
      'Speed tells how far you get in one unit of time. 80 kilometres per hour means 80 kilometres in one hour. On a real trip this is the average speed.',
    'qty.speed.summary.speed-picture': 'At 80 km/h: 40 km in 30 min, 160 km in 2 h.',
    'qty.speed.summary.speed-picture.spoken':
      'At 80 kilometres per hour: 40 kilometres in 30 minutes, 160 kilometres in 2 hours.',
    'qty.speed.summary.formulas':
      'Distance s, speed v, time t: distance = speed times time. The other two formulas follow from it.',
    'qty.speed.summary.h-minutes': 'Minutes are not decimals',
    'qty.speed.summary.minutes':
      'An hour has 60 minutes: 15 min = 0.25 h, 30 min = 0.5 h, 45 min = 0.75 h. With 20 or 40 min, work in minutes.',
    'qty.speed.summary.minutes.spoken':
      'An hour has 60 minutes: 15 minutes are 0.25 hours, 30 minutes are 0.5 hours, 45 minutes are 0.75 hours. With 20 or 40 minutes, work in minutes.',
    'qty.speed.summary.h-convert': 'km/h and m/s',
    'qty.speed.summary.h-convert.spoken': 'Kilometres per hour and metres per second',
    'qty.speed.summary.convert':
      'From m/s to km/h times 3.6, from km/h to m/s divided by 3.6. The number in km/h is always the larger one. Remember: 10 m/s = 36 km/h.',
    'qty.speed.summary.convert.spoken':
      'From metres per second to kilometres per hour times 3.6, back divided by 3.6. The number in kilometres per hour is always the larger one. Remember: 10 metres per second are 36 kilometres per hour.',
    'qty.speed.summary.estimate':
      'For estimating: on foot about 4 to 5 km/h, by bike 15 to 20 km/h, a car in town 50 km/h, an Intercity train 100 to 200 km/h.',
    'qty.speed.summary.estimate.spoken':
      'For estimating: on foot about 4 to 5 kilometres per hour, by bike 15 to 20, a car in town 50, an Intercity train 100 to 200 kilometres per hour.',
    'qty.speed.word.speed': 'speed',
    'qty.speed.word.speed.meaning': 'How far you get in one unit of time, for example in km/h.',
    'qty.speed.word.speed.meaning.spoken':
      'How far you get in one unit of time, for example in kilometres per hour.',
    'qty.speed.word.average': 'average speed',
    'qty.speed.word.average.meaning':
      'The whole distance divided by the whole time, even if you were sometimes faster and sometimes slower.',
    'qty.speed.word.distance': 'distance',
    'qty.speed.word.distance.meaning': 'How far you travel, for example in km.',
    'qty.speed.word.distance.meaning.spoken': 'How far you travel, for example in kilometres.',
    'qty.speed.word.time': 'time (duration)',
    'qty.speed.word.time.meaning': 'How long you are on your way, in hours or minutes.',
    'qty.speed.word.kmh': 'km/h',
    'qty.speed.word.kmh.spoken': 'kilometres per hour',
    'qty.speed.word.kmh.meaning': 'Kilometres per hour: kilometres divided by hours.',
    'qty.speed.word.ms': 'm/s',
    'qty.speed.word.ms.spoken': 'metres per second',
    'qty.speed.word.ms.meaning':
      'Metres per second: for running, wind and in physics. 1 m/s = 3.6 km/h.',
    'qty.speed.word.ms.meaning.spoken':
      'Metres per second: for running, wind and in physics. 1 metre per second is 3.6 kilometres per hour.',
    'qty.speed.word.convert': 'to convert',
    'qty.speed.word.convert.meaning': 'To write the same speed in another unit.',
    'qty.speed.use.everyday': 'In everyday life',
    'qty.speed.use.badi':
      'The swimming pool is {s} away. By bike you ride at about {v}. That takes 12 : 16 = 0.75 h, which is {t}.',
    'qty.speed.use.badi.spoken':
      'The swimming pool is {s} away. By bike you ride at about {v}. That takes 12 divided by 16 equals 0.75 hours, which is {t}.',
    'qty.speed.use.badi.slider': 'Speed in km/h',
    'qty.speed.use.badi.slider.spoken': 'Speed in kilometres per hour',
    'qty.speed.use.badi.time': 'Riding time for 12 km',
    'qty.speed.use.badi.time.spoken': 'Riding time for 12 kilometres',
    'qty.speed.use.hike':
      'A family plans a hike of {s} on a flat path. If they count on about {v}, they need {t}, without breaks.',
    'qty.speed.use.hike.slider': 'Distance in km',
    'qty.speed.use.hike.slider.spoken': 'Distance in kilometres',
    'qty.speed.use.hike.time': 'Walking time at 4 km/h',
    'qty.speed.use.hike.time.spoken': 'Walking time at 4 kilometres per hour',
    'qty.speed.use.train.who': 'A train driver',
    'qty.speed.use.train':
      'She drives a section of {s} at {v}. She knows: that takes a quarter of an hour, {t}. This is how she keeps to the timetable.',
    'qty.speed.use.truck.who': 'A road transport driver (EFZ)',
    'qty.speed.use.truck':
      'He plans a trip of {s}. With traffic and villages he counts on an average of {v}. The driving time is then {t}, without breaks.',
    'qty.speed.use.truck.slider': 'Average in km/h',
    'qty.speed.use.truck.slider.spoken': 'Average in kilometres per hour',
    'qty.speed.use.truck.time': 'Driving time for 360 km',
    'qty.speed.use.truck.time.spoken': 'Driving time for 360 kilometres',
    'qty.speed.use.wind.who': 'A meteorologist',
    'qty.speed.use.wind':
      'Instruments often give the wind in m/s, a warning for the public in km/h. {ms} is {kmh}: a storm.',
    'qty.speed.use.wind.spoken':
      'Instruments often give the wind in metres per second, a warning for the public in kilometres per hour. {ms} is {kmh}: a storm.',
    'qty.speed.use.wind.slider': 'Wind in m/s',
    'qty.speed.use.wind.slider.spoken': 'Wind in metres per second',
    'qty.speed.use.wind.kmh': 'Wind in km/h',
    'qty.speed.use.wind.kmh.spoken': 'Wind in kilometres per hour',
  },
  rm: {
    'qty.speed.unit.km': 'km',
    'qty.speed.unit.kmh': 'km/h',
    'qty.speed.unit.h': 'h',
    'qty.speed.unit.min': 'min',
    'qty.speed.unit.ms': 'm/s',
    'qty.speed.q.km': '{v} km',
    'qty.speed.q.km.spoken': '{v, plural, one {# kilometer} other {# kilometers}}',
    'qty.speed.q.kmh': '{v} km/h',
    'qty.speed.q.kmh.spoken': '{v, plural, one {# kilometer} other {# kilometers}} per ura',
    'qty.speed.q.h': '{v} h',
    'qty.speed.q.h.spoken': '{v, plural, one {# ura} other {# uras}}',
    'qty.speed.q.min': '{v} min',
    'qty.speed.q.min.spoken': '{v, plural, one {# minuta} other {# minutas}}',
    'qty.speed.q.m': '{v} m',
    'qty.speed.q.m.spoken': '{v, plural, one {# meter} other {# meters}}',
    'qty.speed.q.s': '{v} s',
    'qty.speed.q.s.spoken': '{v, plural, one {# secunda} other {# secundas}}',
    'qty.speed.q.ms': '{v} m/s',
    'qty.speed.q.ms.spoken': '{v, plural, one {# meter} other {# meters}} per secunda',
    'qty.speed.time.h': '{h} h',
    'qty.speed.time.h.spoken': '{h, plural, one {# ura} other {# uras}}',
    'qty.speed.time.min': '{m} min',
    'qty.speed.time.min.spoken': '{m, plural, one {# minuta} other {# minutas}}',
    'qty.speed.time.hmin': '{h} h {m} min',
    'qty.speed.time.hmin.spoken':
      '{h, plural, one {# ura} other {# uras}} {m, plural, one {# minuta} other {# minutas}}',
    'qty.speed.calc.prompt.distance':
      '{ctx, select, hike {Ina gruppa da viandants va} bike {Ina velocipedista va} car {In auto va} other {In tren va}} {t} cun {v}. Quant lunga è la distanza?',
    'qty.speed.calc.prompt.speed':
      '{ctx, select, hike {Ina gruppa da viandants fa} bike {Ina velocipedista fa} car {In auto fa} other {In tren fa}} {s} en {t}. Quant gronda è la sveltezza media?',
    'qty.speed.calc.prompt.time':
      '{ctx, select, hike {Ina gruppa da viandants fa} bike {Ina velocipedista fa} car {In auto fa} other {In tren fa}} {s} cun ina sveltezza media da {v}. Quant ditg dura quai? {form, select, h {Inditgescha la durada en uras.} min {Inditgescha la durada en minutas.} other {Inditgescha la durada en uras e minutas.}}',
    'qty.speed.calc.prompt.compare':
      '{ctx, select, hike {Duas gruppas da viandants} bike {Duas velocipedistas} car {Dus autos} other {Dus trens}} èn en viadi. A fa {sa} en {ta}, B {sb} en {tb}. Tgi è pli svelt en media?',
    'qty.speed.calc.option.a': 'A è pli svelt.',
    'qty.speed.calc.option.b': 'B è pli svelt.',
    'qty.speed.calc.option.same': 'Omadus èn tuttina svelts.',
    'qty.speed.calc.word.distance': 'Distanza',
    'qty.speed.calc.word.time': 'Durada',
    'qty.speed.calc.word.who': 'Tgi',
    'qty.speed.calc.hint.per-hour': '{v} munta: {km} en in’ura.',
    'qty.speed.calc.hint.hours': '{t} èn {th}.',
    'qty.speed.calc.hint.whole-hours':
      'En {t} fas ti questa via tantas giadas sco quai ch’i dat uras.',
    'qty.speed.calc.hint.speed':
      'Sveltezza en km/h munta kilometers per ura. Parta la distanza tras la durada en uras.',
    'qty.speed.calc.hint.speed.spoken':
      'Sveltezza en kilometers per ura munta: Quants kilometers en in’ura? Parta la distanza tras la durada en uras.',
    'qty.speed.calc.hint.minutes':
      '{t} èn {T}. Quinta l’emprim quant lunsch ch’ins va en {g}, lura en 60 minutas.',
    'qty.speed.calc.hint.time': 'Parta la distanza tras la sveltezza.',
    'qty.speed.calc.hint.time-estimate':
      'En in’ura fa ins {v}. Quantas uras u minutas dovri per {s}?',
    'qty.speed.calc.hint.compare': 'Quinta per omadus quant lunsch ch’els van en in’ura.',
    'qty.speed.calc.hint.compare-minutes':
      'Quinta cun las minutas: A dovra {ta} minutas, B {tb} minutas. In’ura ha 60 minutas.',
    'qty.speed.calc.feedback.minutes-as-decimal':
      'In’ura ha 60 minutas, betg 100. Perquai n’èn {t} betg {wrong}. Converta las minutas correctamain en uras u quinta cun las minutas.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare':
      'In’ura ha 60 minutas, betg 100: 1 h 30 min èn 1.5 h, betg 1.3 h. Converta las duradas correctamain u quinta cun las minutas.',
    'qty.speed.calc.feedback.minutes-as-decimal-compare.spoken':
      'In’ura ha 60 minutas, betg 100: 1 ura 30 minutas èn 1,5 uras, betg 1,3 uras. Converta las duradas correctamain u quinta cun las minutas.',
    'qty.speed.calc.feedback.minutes-as-hours':
      '{t} èn main ch’in’ura. Converta l’emprim en uras: {t} èn {th}.',
    'qty.speed.calc.feedback.multiplied':
      'km/h munta kilometers per ura: distanza partida tras durada. Qua vegni partì, betg multiplitgà.',
    'qty.speed.calc.feedback.multiplied.spoken':
      'Kilometers per ura munta: distanza partida tras durada. Qua vegni partì, betg multiplitgà.',
    'qty.speed.calc.feedback.divided-wrong-way':
      'Parta la distanza tras la durada, betg la durada tras la distanza. Uschia survegns ti kilometers per ura.',
    'qty.speed.calc.feedback.divided-wrong-way-time':
      'Parta la distanza tras la sveltezza: {s} tras {v}. Stima: Sche la distanza è pli lunga che {v}, dura quai dapli ch’in’ura.',
    'qty.speed.calc.feedback.time-as-decimal-h':
      'En il champ van uras sco dumber decimal. {t} èn {th}, betg {wrong} h: In’ura ha 60 minutas, betg 100.',
    'qty.speed.calc.feedback.time-as-decimal-h.spoken':
      'En il champ van uras sco dumber decimal. {t} èn {th}, betg {wrong} uras: In’ura ha 60 minutas, betg 100.',
    'qty.speed.calc.feedback.time-as-decimal-min':
      '{th} n’èn betg {wrong}: Las cifras suenter il punct n’èn betg minutas. In’ura ha 60 minutas, pia èn {th} exactamain {t}.',
    'qty.speed.calc.step.to-hours': '{t} èn {th}.',
    'qty.speed.calc.step.to-minutes': 'Converta la durada en minutas: {t} èn {T}.',
    'qty.speed.calc.step.per-hour': '{v} munta: En in’ura va ins {km} lunsch.',
    'qty.speed.calc.step.multiply': 'Multiplitgescha cun la durada en uras: {eq}.',
    'qty.speed.calc.step.result-distance': 'En {t} è la distanza {s} lunga.',
    'qty.speed.calc.step.speed-rule':
      'Sveltezza en km/h munta: Quants kilometers en in’ura? Parta la distanza tras la durada en uras.',
    'qty.speed.calc.step.speed-rule.spoken':
      'Sveltezza en kilometers per ura munta: Quants kilometers en in’ura? Parta la distanza tras la durada en uras.',
    'qty.speed.calc.step.divide': 'Parta: {eq}.',
    'qty.speed.calc.step.minutes-down': 'En {g}: {eq}, pia {km}.',
    'qty.speed.calc.step.minutes-up': 'En 60 minutas: {eq}, pia {km}.',
    'qty.speed.calc.step.result-speed': 'La sveltezza media è {v}.',
    'qty.speed.calc.step.time-rule':
      '{v} munta: {km} en in’ura. Parta la distanza tras la sveltezza.',
    'qty.speed.calc.step.divide-time': 'Parta: {eq}.',
    'qty.speed.calc.step.time-minutes':
      'Distanza tras sveltezza dat la durada en uras. Giada 60 dat las minutas: {eq}, pia {T}.',
    'qty.speed.calc.step.split': '{T} èn {h} e {m, plural, one {# minuta} other {# minutas}}.',
    'qty.speed.calc.step.result-time': 'Quai dura {t}.',
    'qty.speed.calc.step.compare-rule':
      'Quinta per omadus la sveltezza: Quant lunsch van els en 60 minutas?',
    'qty.speed.calc.step.compare-trip': '{who}: {s} en {T}. En 60 minutas: {eq}, pia {v}.',
    'qty.speed.calc.step.compare-a': '{va} è dapli che {vb}: A è pli svelt.',
    'qty.speed.calc.step.compare-b': '{vb} è dapli che {va}: B è pli svelt.',
    'qty.speed.calc.step.compare-same': 'Omadus van {va}: Els èn tuttina svelts.',
    'qty.speed.convert.prompt.ms-kmh': 'Converta {x} en km/h.',
    'qty.speed.convert.prompt.ms-kmh.spoken': 'Converta {x} en kilometers per ura.',
    'qty.speed.convert.prompt.kmh-ms': 'Converta {x} en m/s.',
    'qty.speed.convert.prompt.kmh-ms.spoken': 'Converta {x} en meters per secunda.',
    'qty.speed.convert.prompt.run':
      '{mover, select, run {Ina curridra} swim {In nudader} other {Ina velocipedista}} fa {d} en {sec}. Quant svelt è quai en km/h?',
    'qty.speed.convert.prompt.run.spoken':
      '{mover, select, run {Ina curridra} swim {In nudader} other {Ina velocipedista}} fa {d} en {sec}. Quant svelt è quai en kilometers per ura?',
    'qty.speed.convert.prompt.compare':
      '{animal, select, cheetah {In gepard} horse {In chaval} hare {In lieur} other {In strauss}} po currer var {x}. {vehicle, select, car {In auto} other {In tren}} va {ms}. Tgi è pli svelt?',
    'qty.speed.convert.option.animal':
      '{animal, select, cheetah {Il gepard} horse {Il chaval} hare {Il lieur} other {Il strauss}}',
    'qty.speed.convert.option.vehicle': '{vehicle, select, car {L’auto} other {Il tren}}',
    'qty.speed.convert.option.same': 'Omadus èn tuttina svelts.',
    'qty.speed.convert.step.run': 'Parta la distanza tras la durada: {eq}, pia {v}.',
    'qty.speed.convert.step.factor':
      '1 m/s munta 1 m en mintga secunda. In’ura ha 3600 secundas: 3600 m = 3.6 km. Pia 1 m/s = 3.6 km/h.',
    'qty.speed.convert.step.factor.spoken':
      '1 meter per secunda munta 1 meter en mintga secunda. In’ura ha 3600 secundas: 3600 meters èn 3,6 kilometers. Pia è 1 meter per secunda tuttina sco 3,6 kilometers per ura.',
    'qty.speed.convert.step.multiply': 'Da m/s en km/h: giada 3.6. {eq}, pia {v}.',
    'qty.speed.convert.step.multiply.spoken':
      'Da meters per secunda en kilometers per ura: giada 3,6. {eq}, pia {v}.',
    'qty.speed.convert.step.divide': 'Da km/h en m/s: tras 3.6. {eq}, pia {v}.',
    'qty.speed.convert.step.divide.spoken':
      'Da kilometers per ura en meters per secunda: tras 3,6. {eq}, pia {v}.',
    'qty.speed.convert.step.check-smaller':
      'Attenziun: En m/s è il dumber pli pitschen che en km/h. Per cumparegliar: 36 km/h = 10 m/s.',
    'qty.speed.convert.step.check-smaller.spoken':
      'Attenziun: En meters per secunda è il dumber pli pitschen che en kilometers per ura. Per cumparegliar: 36 kilometers per ura èn 10 meters per secunda.',
    'qty.speed.convert.step.same-unit':
      'Cumparegliar pon ins mo en la medema unitad. Converta ils m/s en km/h.',
    'qty.speed.convert.step.same-unit.spoken':
      'Cumparegliar pon ins mo en la medema unitad. Converta ils meters per secunda en kilometers per ura.',
    'qty.speed.convert.step.compare-animal':
      '{x} è dapli che {v}: {animal, select, cheetah {Il gepard} horse {Il chaval} hare {Il lieur} other {Il strauss}} è pli svelt.',
    'qty.speed.convert.step.compare-vehicle':
      '{v} è dapli che {x}: {vehicle, select, car {L’auto} other {Il tren}} è pli svelt.',
    'qty.speed.convert.step.compare-same': 'Omadus fan {x}: Els èn tuttina svelts.',
    'qty.speed.convert.hint.factor': '1 m/s = 3.6 km/h. Tegna endament: 10 m/s = 36 km/h.',
    'qty.speed.convert.hint.factor.spoken':
      '1 meter per secunda èn 3,6 kilometers per ura. Tegna endament: 10 meters per secunda èn 36 kilometers per ura.',
    'qty.speed.convert.hint.run': 'Quinta l’emprim ils meters per secunda, lura giada 3.6.',
    'qty.speed.convert.hint.run.spoken': 'Quinta l’emprim ils meters per secunda, lura giada 3,6.',
    'qty.speed.convert.hint.smaller': 'En m/s è il dumber pli pitschen: Parta tras 3.6.',
    'qty.speed.convert.hint.smaller.spoken':
      'En meters per secunda è il dumber pli pitschen: Parta tras 3,6.',
    'qty.speed.convert.hint.larger': 'En km/h è il dumber pli grond: Multiplitgescha cun 3.6.',
    'qty.speed.convert.hint.larger.spoken':
      'En kilometers per ura è il dumber pli grond: Multiplitgescha cun 3,6.',
    'qty.speed.convert.feedback.wrong-direction-ms':
      'En m/s è il dumber pli pitschen che en km/h. Parta tras 3.6 empè da multiplitgar.',
    'qty.speed.convert.feedback.wrong-direction-ms.spoken':
      'En meters per secunda è il dumber pli pitschen che en kilometers per ura. Parta tras 3,6 empè da multiplitgar.',
    'qty.speed.convert.feedback.wrong-direction-kmh':
      'En km/h è il dumber pli grond che en m/s. Multiplitgescha ils m/s cun 3.6 empè da partir.',
    'qty.speed.convert.feedback.wrong-direction-kmh.spoken':
      'En kilometers per ura è il dumber pli grond che en meters per secunda. Multiplitgescha cun 3,6 empè da partir.',
    'qty.speed.convert.feedback.by-60':
      'In’ura ha 3600 secundas, betg 60. Ed 1 km èn 1000 m. Ensemen dat quai il factur 3.6.',
    'qty.speed.convert.feedback.by-60.spoken':
      'In’ura ha 3600 secundas, betg 60. Ed 1 kilometer èn 1000 meters. Ensemen dat quai il factur 3,6.',
    'qty.speed.convert.feedback.length-only':
      'Ti has convertì mo la lunghezza, betg il temp. km en m munta giada 1000, ma in’ura ha er 3600 secundas: Parta anc tras 3600.',
    'qty.speed.convert.feedback.length-only.spoken':
      'Ti has convertì mo la lunghezza, betg il temp. Kilometers en meters munta giada 1000, ma in’ura ha er 3600 secundas: Parta anc tras 3600.',
    'qty.speed.lesson.per-hour':
      '80 km/h munta: Tgi che va vinavant uschia, è suenter in’ura 80 km pli lunsch. Suenter mes’ura 40 km, suenter duas uras 160 km.',
    'qty.speed.lesson.per-hour.spoken':
      '80 kilometers per ura munta: Tgi che va vinavant uschia, è suenter in’ura 80 kilometers pli lunsch. Suenter mes’ura 40 kilometers, suenter duas uras 160 kilometers.',
    'qty.speed.lesson.formulas':
      'Distanza = sveltezza giada durada. Viceversa: sveltezza = distanza tras durada, e durada = distanza tras sveltezza. La durada adina en uras, sche la sveltezza è en km/h.',
    'qty.speed.lesson.formulas.spoken':
      'Distanza egual sveltezza giada durada. Viceversa: sveltezza egual distanza tras durada, e durada egual distanza tras sveltezza. La durada adina en uras, sche la sveltezza è en kilometers per ura.',
    'qty.speed.lesson.minutes':
      'In’ura ha 60 minutas, betg 100. Mes’ura èn 30 min e 0.5 h. Pia èn 1 h 30 min exactamain 1.5 h, betg 1.3 h.',
    'qty.speed.lesson.minutes.spoken':
      'In’ura ha 60 minutas, betg 100. Mes’ura èn 30 minutas e 0,5 uras. Pia èn 1 ura 30 minutas exactamain 1,5 uras, betg 1,3 uras.',
    'qty.speed.lesson.minute-route':
      'Cun 20 u 40 minutas quintas ti meglier cun las minutas: 24 km en 1 h 20 min, pia en 80 min. En 20 min èn quai 6 km, en 60 min trais giadas uschè bler: 18 km. Quai èn 18 km/h.',
    'qty.speed.lesson.minute-route.spoken':
      'Cun 20 u 40 minutas quintas ti meglier cun las minutas: 24 kilometers en 1 ura 20 minutas, pia en 80 minutas. En 20 minutas èn quai 6 kilometers, en 60 minutas trais giadas uschè bler: 18 kilometers. Quai èn 18 kilometers per ura.',
    'qty.speed.lesson.factor':
      'En ina secunda 10 m: En in’ura èn quai 3600 giada 10 m = 36 km. Pia 10 m/s = 36 km/h. Da m/s en km/h giada 3.6, enavos tras 3.6.',
    'qty.speed.lesson.factor.spoken':
      'En ina secunda 10 meters: En in’ura èn quai 3600 giada 10 meters, pia 36 kilometers. Pia èn 10 meters per secunda 36 kilometers per ura. Da meters per secunda en kilometers per ura giada 3,6, enavos tras 3,6.',
    'qty.speed.summary.h-speed': 'Distanza en ina ura',
    'qty.speed.summary.speed':
      'La sveltezza di, quant lunsch ch’ins va en ina unitad da temp. 80 km/h munta: 80 km en in’ura. Sin in viadi real è quai la sveltezza media.',
    'qty.speed.summary.speed.spoken':
      'La sveltezza di, quant lunsch ch’ins va en ina unitad da temp. 80 kilometers per ura munta: 80 kilometers en in’ura. Sin in viadi real è quai la sveltezza media.',
    'qty.speed.summary.speed-picture': 'Cun 80 km/h: 40 km en 30 min, 160 km en 2 h.',
    'qty.speed.summary.speed-picture.spoken':
      'Cun 80 kilometers per ura: 40 kilometers en 30 minutas, 160 kilometers en 2 uras.',
    'qty.speed.summary.formulas':
      'Distanza s, sveltezza v, durada t: distanza = sveltezza giada durada. Da quai resultan las duas autras furmlas.',
    'qty.speed.summary.h-minutes': 'Minutas n’èn betg decimalas',
    'qty.speed.summary.minutes':
      'In’ura ha 60 minutas: 15 min = 0.25 h, 30 min = 0.5 h, 45 min = 0.75 h. Cun 20 u 40 min quinta cun las minutas.',
    'qty.speed.summary.minutes.spoken':
      'In’ura ha 60 minutas: 15 minutas èn 0,25 uras, 30 minutas èn 0,5 uras, 45 minutas èn 0,75 uras. Cun 20 u 40 minutas quinta cun las minutas.',
    'qty.speed.summary.h-convert': 'km/h e m/s',
    'qty.speed.summary.h-convert.spoken': 'Kilometers per ura e meters per secunda',
    'qty.speed.summary.convert':
      'Da m/s en km/h giada 3.6, da km/h en m/s tras 3.6. Il dumber en km/h è adina il pli grond. Tegna endament: 10 m/s = 36 km/h.',
    'qty.speed.summary.convert.spoken':
      'Da meters per secunda en kilometers per ura giada 3,6, enavos tras 3,6. Il dumber en kilometers per ura è adina il pli grond. Tegna endament: 10 meters per secunda èn 36 kilometers per ura.',
    'qty.speed.summary.estimate':
      'Per stimar: A pe var 4 fin 5 km/h, cun il velo 15 fin 20 km/h, in auto en il vitg 50 km/h, in Intercity 100 fin 200 km/h.',
    'qty.speed.summary.estimate.spoken':
      'Per stimar: A pe var 4 fin 5 kilometers per ura, cun il velo 15 fin 20, in auto en il vitg 50, in Intercity 100 fin 200 kilometers per ura.',
    'qty.speed.word.speed': 'sveltezza',
    'qty.speed.word.speed.meaning':
      'Quant lunsch ch’ins va en ina unitad da temp, per exempel en km/h.',
    'qty.speed.word.speed.meaning.spoken':
      'Quant lunsch ch’ins va en ina unitad da temp, per exempel en kilometers per ura.',
    'qty.speed.word.average': 'sveltezza media',
    'qty.speed.word.average.meaning':
      'L’entira distanza tras l’entira durada, er sch’ins è stà per via ina giada pli svelt ed ina giada pli plaun.',
    'qty.speed.word.distance': 'distanza',
    'qty.speed.word.distance.meaning': 'La via ch’ins fa, per exempel en km.',
    'qty.speed.word.distance.meaning.spoken': 'La via ch’ins fa, per exempel en kilometers.',
    'qty.speed.word.time': 'durada',
    'qty.speed.word.time.meaning': 'Quant ditg ch’ins è en viadi, en uras u minutas.',
    'qty.speed.word.kmh': 'km/h',
    'qty.speed.word.kmh.spoken': 'kilometers per ura',
    'qty.speed.word.kmh.meaning': 'Kilometers per ura: kilometers partids tras uras.',
    'qty.speed.word.ms': 'm/s',
    'qty.speed.word.ms.spoken': 'meters per secunda',
    'qty.speed.word.ms.meaning':
      'Meters per secunda: per currer, per il vent ed en la fisica. 1 m/s = 3.6 km/h.',
    'qty.speed.word.ms.meaning.spoken':
      'Meters per secunda: per currer, per il vent ed en la fisica. 1 meter per secunda èn 3,6 kilometers per ura.',
    'qty.speed.word.convert': 'convertir',
    'qty.speed.word.convert.meaning': 'Scriver la medema sveltezza en in’autra unitad.',
    'qty.speed.use.everyday': 'En il mintgadi',
    'qty.speed.use.badi':
      'Il bogn è {s} lunsch davent. Cun il velo vas ti var {v}. Quai dura 12 : 16 = 0.75 h, pia {t}.',
    'qty.speed.use.badi.spoken':
      'Il bogn è {s} lunsch davent. Cun il velo vas ti var {v}. Quai dura 12 tras 16 egual 0,75 uras, pia {t}.',
    'qty.speed.use.badi.slider': 'Sveltezza en km/h',
    'qty.speed.use.badi.slider.spoken': 'Sveltezza en kilometers per ura',
    'qty.speed.use.badi.time': 'Temp da viadi per 12 km',
    'qty.speed.use.badi.time.spoken': 'Temp da viadi per 12 kilometers',
    'qty.speed.use.hike':
      'Ina famiglia planisescha ina viandada da {s} sin ina via plana. Tgi che quinta cun var {v}, dovra {t}, senza pausas.',
    'qty.speed.use.hike.slider': 'Distanza en km',
    'qty.speed.use.hike.slider.spoken': 'Distanza en kilometers',
    'qty.speed.use.hike.time': 'Temp da chaminar cun 4 km/h',
    'qty.speed.use.hike.time.spoken': 'Temp da chaminar cun 4 kilometers per ura',
    'qty.speed.use.train.who': 'Ina manischunza da locomotiva',
    'qty.speed.use.train':
      'Ella va in tschancun da {s} cun {v}. Ella sa: Quai dura in quart d’ura, pia {t}. Uschia tegna ella l’urari.',
    'qty.speed.use.truck.who': 'In specialist da transport sin via EFZ',
    'qty.speed.use.truck':
      'El planisescha ina tura da {s}. Cun il traffic e las traversadas da vitgs quinta el cun ina media da {v}. Il temp da viadi è lura {t}, senza pausas.',
    'qty.speed.use.truck.slider': 'Media en km/h',
    'qty.speed.use.truck.slider.spoken': 'Media en kilometers per ura',
    'qty.speed.use.truck.time': 'Temp da viadi per 360 km',
    'qty.speed.use.truck.time.spoken': 'Temp da viadi per 360 kilometers',
    'qty.speed.use.wind.who': 'Ina meteorologa',
    'qty.speed.use.wind':
      'Apparats da mesirar indicheschan il vent savens en m/s, in avertiment per la populaziun en km/h. {ms} èn {kmh}: ina tempesta.',
    'qty.speed.use.wind.spoken':
      'Apparats da mesirar indicheschan il vent savens en meters per secunda, in avertiment per la populaziun en kilometers per ura. {ms} èn {kmh}: ina tempesta.',
    'qty.speed.use.wind.slider': 'Vent en m/s',
    'qty.speed.use.wind.slider.spoken': 'Vent en meters per secunda',
    'qty.speed.use.wind.kmh': 'Vent en km/h',
    'qty.speed.use.wind.kmh.spoken': 'Vent en kilometers per ura',
  },
}
