/**
 * Messages of zeit.spannen in five languages. French: narrow no-break space
 * before ? ! ; and a no-break space before : (written as escapes). Romansh is
 * a best guess (theory.md section 9).
 */
import type { Messages } from '@openmathesis/pack-sdk'

const Q = ' ?'
const C = ' :'

export const messages: Messages = {
  'de-CH': {
    'zeit.hmin.prompt': 'Wie viele Minuten sind {h} h {m} min?',
    'zeit.hmin.prompt.spoken':
      'Wie viele Minuten sind {h, plural, one {# Stunde} other {# Stunden}} und {m, plural, one {# Minute} other {# Minuten}}?',
    'zeit.hmin.prompt.whole': 'Wie viele Minuten sind {h} h?',
    'zeit.hmin.prompt.whole.spoken':
      'Wie viele Minuten sind {h, plural, one {# Stunde} other {# Stunden}}?',
    'zeit.hmin.fb.hundred': 'Eine Stunde hat 60 Minuten, nicht 100. Rechne {h} · 60.',
    'zeit.hmin.fb.add-numbers':
      '{h} h sind viel mehr als {h} Minuten. Rechne zuerst die Stunden in Minuten um.',
    'zeit.hmin.step.hours': '1 h = 60 min, also {h} h = {hm} min.',
    'zeit.hmin.step.add': '{hm} min + {m} min = {total} min.',
    'zeit.hmin.hint1': 'Wie viele Minuten hat eine Stunde?',
    'zeit.hmin.hint2': 'Rechne {h} · 60 und zähle dann die Minuten dazu.',
    'zeit.spanne.prompt': 'Von {start} bis {end}: Wie viele Minuten sind das?',
    'zeit.spanne.fb.decimal':
      'Uhrzeiten kann man nicht wie Zahlen abziehen: Eine Stunde hat 60 Minuten. Springe zuerst zur vollen Stunde.',
    'zeit.spanne.fb.minutes-only': 'Vergiss die volle Stunde nicht: Springe zuerst bis {full}.',
    'zeit.spanne.fb.hour-only':
      'Schau auch auf die Minuten: Springe vom Anfang zur vollen Stunde und von dort zum Ende.',
    'zeit.spanne.step.to-full': 'Von {from} bis zur vollen Stunde {to}: {min} min.',
    'zeit.spanne.step.hours': 'Von {from} bis {to}: {h} h = {min} min.',
    'zeit.spanne.step.jump': 'Von {from} bis {to}: {min} min.',
    'zeit.spanne.step.sum': 'Zusammen: {parts} = {total} min.',
    'zeit.spanne.step.total': 'Die Zeitspanne ist {total} min.',
    'zeit.spanne.step.hmin': '{total} min sind {h} h {m} min.',
    'zeit.spanne.step.hmin.spoken':
      '{total} Minuten sind {h, plural, one {# Stunde} other {# Stunden}} und {m, plural, one {# Minute} other {# Minuten}}.',
    'zeit.spanne.hint1': 'Springe zuerst bis zur nächsten vollen Stunde.',
    'zeit.spanne.hint2': 'Von {start} bis {full}: Wie viele Minuten?',
    'zeit.hmin.lesson.explain1':
      'Eine Stunde hat 60 Minuten. Zwei Stunden haben 2 · 60 = 120 Minuten.',
    'zeit.hmin.lesson.explain2':
      'Bei 2 h 15 min rechnest du zuerst die Stunden um: 120 min. Dann kommen die 15 min dazu: 135 min.',
    'zeit.hmin.lesson.practice': 'Jetzt du.',
    'zeit.spanne.lesson.explain1':
      'Wie lange dauert es von 14:35 bis 15:20? Springe zuerst bis zur vollen Stunde: Von 14:35 bis 15:00 sind es 25 min.',
    'zeit.spanne.lesson.explain2': 'Dann von 15:00 bis 15:20: 20 min. Zusammen 25 + 20 = 45 min.',
    'zeit.spanne.lesson.explain3':
      'Uhrzeiten nie wie Zahlen abziehen: 1520 − 1435 = 85 ist falsch, denn eine Stunde hat nur 60 Minuten.',
    'zeit.spanne.lesson.practice': 'Jetzt du.',
    'zeit.spannen.summary.h-main': 'Stunden und Minuten',
    'zeit.spannen.summary.rule': '1 h = 60 min',
    'zeit.spannen.summary.convert': 'Stunden in Minuten: Stunden mal 60, dann die Minuten dazu.',
    'zeit.spannen.summary.h-span': 'Von einer Uhrzeit zur anderen',
    'zeit.spannen.summary.span':
      'Springe auf dem Zeitstrahl zur vollen Stunde, dann über die vollen Stunden, dann zum Ende. Zähle die Sprünge zusammen.',
    'zeit.spannen.summary.check': 'Prüfe: Ist die Spanne kürzer oder länger als eine Stunde?',
    'zeit.spannen.use.film.who': 'Im Kino',
    'zeit.spannen.use.film.said':
      'Der Film beginnt um 14:35 und endet um 16:10. Er dauert 1 h 35 min, also 95 Minuten.',
    'zeit.spannen.use.baker.who': 'Bäckerin-Konditorin EFZ',
    'zeit.spannen.use.baker.said':
      'Der Teig ruht von 6:40 bis 8:05. Erst dann formt die Bäckerin die Brote: 85 Minuten Ruhezeit.',
  },
  'fr-CH': {
    'zeit.hmin.prompt': `Combien de minutes font {h} h {m} min${Q}`,
    'zeit.hmin.prompt.spoken': `Combien de minutes font {h, plural, one {# heure} other {# heures}} et {m, plural, one {# minute} other {# minutes}}${Q}`,
    'zeit.hmin.prompt.whole': `Combien de minutes font {h} h${Q}`,
    'zeit.hmin.prompt.whole.spoken': `Combien de minutes font {h, plural, one {# heure} other {# heures}}${Q}`,
    'zeit.hmin.fb.hundred': 'Une heure a 60 minutes, pas 100. Calcule {h} · 60.',
    'zeit.hmin.fb.add-numbers':
      "{h} h, c'est bien plus que {h} minutes. Convertis d'abord les heures en minutes.",
    'zeit.hmin.step.hours': '1 h = 60 min, donc {h} h = {hm} min.',
    'zeit.hmin.step.add': '{hm} min + {m} min = {total} min.',
    'zeit.hmin.hint1': `Combien de minutes a une heure${Q}`,
    'zeit.hmin.hint2': 'Calcule {h} · 60, puis ajoute les minutes.',
    'zeit.spanne.prompt': `De {start} à {end}${C} combien de minutes${Q}`,
    'zeit.spanne.fb.decimal': `On ne soustrait pas des heures comme des nombres${C} une heure a 60 minutes. Saute d'abord jusqu'à l'heure pleine.`,
    'zeit.spanne.fb.minutes-only': `N'oublie pas l'heure pleine${C} saute d'abord jusqu'à {full}.`,
    'zeit.spanne.fb.hour-only': `Regarde aussi les minutes${C} saute du début à l'heure pleine, puis de là jusqu'à la fin.`,
    'zeit.spanne.step.to-full': `De {from} jusqu'à l'heure pleine {to}${C} {min} min.`,
    'zeit.spanne.step.hours': `De {from} à {to}${C} {h} h = {min} min.`,
    'zeit.spanne.step.jump': `De {from} à {to}${C} {min} min.`,
    'zeit.spanne.step.sum': `En tout${C} {parts} = {total} min.`,
    'zeit.spanne.step.total': 'La durée est de {total} min.',
    'zeit.spanne.step.hmin': '{total} min, ce sont {h} h {m} min.',
    'zeit.spanne.step.hmin.spoken':
      '{total} minutes, ce sont {h, plural, one {# heure} other {# heures}} et {m, plural, one {# minute} other {# minutes}}.',
    'zeit.spanne.hint1': "Saute d'abord jusqu'à la prochaine heure pleine.",
    'zeit.spanne.hint2': `De {start} à {full}${C} combien de minutes${Q}`,
    'zeit.hmin.lesson.explain1': 'Une heure a 60 minutes. Deux heures ont 2 · 60 = 120 minutes.',
    'zeit.hmin.lesson.explain2': `Pour 2 h 15 min, convertis d'abord les heures${C} 120 min. Puis ajoute les 15 min${C} 135 min.`,
    'zeit.hmin.lesson.practice': 'À toi.',
    'zeit.spanne.lesson.explain1': `Combien de temps de 14 h 35 à 15 h 20${Q} Saute d'abord jusqu'à l'heure pleine${C} de 14 h 35 à 15 h 00, il y a 25 min.`,
    'zeit.spanne.lesson.explain2': `Puis de 15 h 00 à 15 h 20${C} 20 min. En tout 25 + 20 = 45 min.`,
    'zeit.spanne.lesson.explain3': `Ne soustrais jamais des heures comme des nombres${C} 1520 − 1435 = 85 est faux, car une heure n'a que 60 minutes.`,
    'zeit.spanne.lesson.practice': 'À toi.',
    'zeit.spannen.summary.h-main': 'Heures et minutes',
    'zeit.spannen.summary.rule': '1 h = 60 min',
    'zeit.spannen.summary.convert': `Heures en minutes${C} les heures fois 60, puis ajouter les minutes.`,
    'zeit.spannen.summary.h-span': "D'une heure à une autre",
    'zeit.spannen.summary.span':
      "Sur la ligne du temps, saute jusqu'à l'heure pleine, puis par-dessus les heures pleines, puis jusqu'à la fin. Additionne les sauts.",
    'zeit.spannen.summary.check': `Vérifie${C} la durée est-elle plus courte ou plus longue qu'une heure${Q}`,
    'zeit.spannen.use.film.who': 'Au cinéma',
    'zeit.spannen.use.film.said':
      'Le film commence à 14 h 35 et finit à 16 h 10. Il dure 1 h 35 min, donc 95 minutes.',
    'zeit.spannen.use.baker.who': 'Boulangère-pâtissière-confiseuse CFC',
    'zeit.spannen.use.baker.said': `La pâte repose de 6 h 40 à 8 h 05. Ensuite seulement, la boulangère façonne les pains${C} 85 minutes de repos.`,
  },
  'it-CH': {
    'zeit.hmin.prompt': 'Quanti minuti sono {h} h {m} min?',
    'zeit.hmin.prompt.spoken':
      'Quanti minuti sono {h, plural, one {# ora} other {# ore}} e {m, plural, one {# minuto} other {# minuti}}?',
    'zeit.hmin.prompt.whole': 'Quanti minuti sono {h} h?',
    'zeit.hmin.prompt.whole.spoken': 'Quanti minuti sono {h, plural, one {# ora} other {# ore}}?',
    'zeit.hmin.fb.hundred': "Un'ora ha 60 minuti, non 100. Calcola {h} · 60.",
    'zeit.hmin.fb.add-numbers':
      '{h} h sono molto più di {h} minuti. Prima trasforma le ore in minuti.',
    'zeit.hmin.step.hours': '1 h = 60 min, quindi {h} h = {hm} min.',
    'zeit.hmin.step.add': '{hm} min + {m} min = {total} min.',
    'zeit.hmin.hint1': "Quanti minuti ha un'ora?",
    'zeit.hmin.hint2': 'Calcola {h} · 60 e poi aggiungi i minuti.',
    'zeit.spanne.prompt': 'Dalle {start} alle {end}: quanti minuti sono?',
    'zeit.spanne.fb.decimal':
      "Gli orari non si sottraggono come numeri: un'ora ha 60 minuti. Salta prima fino all'ora piena.",
    'zeit.spanne.fb.minutes-only': "Non dimenticare l'ora piena: salta prima fino alle {full}.",
    'zeit.spanne.fb.hour-only':
      "Guarda anche i minuti: salta dall'inizio all'ora piena e da lì alla fine.",
    'zeit.spanne.step.to-full': "Dalle {from} fino all'ora piena, le {to}: {min} min.",
    'zeit.spanne.step.hours': 'Dalle {from} alle {to}: {h} h = {min} min.',
    'zeit.spanne.step.jump': 'Dalle {from} alle {to}: {min} min.',
    'zeit.spanne.step.sum': 'In tutto: {parts} = {total} min.',
    'zeit.spanne.step.total': 'La durata è di {total} min.',
    'zeit.spanne.step.hmin': '{total} min sono {h} h {m} min.',
    'zeit.spanne.step.hmin.spoken':
      '{total} minuti sono {h, plural, one {# ora} other {# ore}} e {m, plural, one {# minuto} other {# minuti}}.',
    'zeit.spanne.hint1': 'Salta prima fino alla prossima ora piena.',
    'zeit.spanne.hint2': 'Dalle {start} alle {full}: quanti minuti?',
    'zeit.hmin.lesson.explain1': "Un'ora ha 60 minuti. Due ore hanno 2 · 60 = 120 minuti.",
    'zeit.hmin.lesson.explain2':
      'Con 2 h 15 min trasformi prima le ore: 120 min. Poi aggiungi i 15 min: 135 min.',
    'zeit.hmin.lesson.practice': 'Ora tocca a te.',
    'zeit.spanne.lesson.explain1':
      "Quanto dura dalle 14:35 alle 15:20? Salta prima fino all'ora piena: dalle 14:35 alle 15:00 sono 25 min.",
    'zeit.spanne.lesson.explain2': 'Poi dalle 15:00 alle 15:20: 20 min. In tutto 25 + 20 = 45 min.',
    'zeit.spanne.lesson.explain3':
      "Non sottrarre mai gli orari come numeri: 1520 − 1435 = 85 è sbagliato, perché un'ora ha solo 60 minuti.",
    'zeit.spanne.lesson.practice': 'Ora tocca a te.',
    'zeit.spannen.summary.h-main': 'Ore e minuti',
    'zeit.spannen.summary.rule': '1 h = 60 min',
    'zeit.spannen.summary.convert': 'Ore in minuti: le ore per 60, poi aggiungere i minuti.',
    'zeit.spannen.summary.h-span': 'Da un orario a un altro',
    'zeit.spannen.summary.span':
      "Sulla linea del tempo salta fino all'ora piena, poi sopra le ore piene, poi fino alla fine. Somma i salti.",
    'zeit.spannen.summary.check': "Controlla: la durata è più corta o più lunga di un'ora?",
    'zeit.spannen.use.film.who': 'Al cinema',
    'zeit.spannen.use.film.said':
      'Il film inizia alle 14:35 e finisce alle 16:10. Dura 1 h 35 min, cioè 95 minuti.',
    'zeit.spannen.use.baker.who': 'Panettiera-pasticciera AFC',
    'zeit.spannen.use.baker.said':
      "L'impasto riposa dalle 6:40 alle 8:05. Solo dopo la panettiera forma i pani: 85 minuti di riposo.",
  },
  en: {
    'zeit.hmin.prompt': 'How many minutes are {h} h {m} min?',
    'zeit.hmin.prompt.spoken':
      'How many minutes are {h, plural, one {# hour} other {# hours}} and {m, plural, one {# minute} other {# minutes}}?',
    'zeit.hmin.prompt.whole': 'How many minutes are {h} h?',
    'zeit.hmin.prompt.whole.spoken':
      'How many minutes are {h, plural, one {# hour} other {# hours}}?',
    'zeit.hmin.fb.hundred': 'An hour has 60 minutes, not 100. Work out {h} · 60.',
    'zeit.hmin.fb.add-numbers':
      '{h} h is much more than {h} minutes. First turn the hours into minutes.',
    'zeit.hmin.step.hours': '1 h = 60 min, so {h} h = {hm} min.',
    'zeit.hmin.step.add': '{hm} min + {m} min = {total} min.',
    'zeit.hmin.hint1': 'How many minutes does an hour have?',
    'zeit.hmin.hint2': 'Work out {h} · 60, then add the minutes.',
    'zeit.spanne.prompt': 'From {start} to {end}: how many minutes is that?',
    'zeit.spanne.fb.decimal':
      'Clock times are not subtracted like numbers: an hour has 60 minutes. Jump to the full hour first.',
    'zeit.spanne.fb.minutes-only': "Don't forget the full hour: jump to {full} first.",
    'zeit.spanne.fb.hour-only':
      'Look at the minutes too: jump from the start to the full hour, and from there to the end.',
    'zeit.spanne.step.to-full': 'From {from} to the full hour, {to}: {min} min.',
    'zeit.spanne.step.hours': 'From {from} to {to}: {h} h = {min} min.',
    'zeit.spanne.step.jump': 'From {from} to {to}: {min} min.',
    'zeit.spanne.step.sum': 'Together: {parts} = {total} min.',
    'zeit.spanne.step.total': 'The time span is {total} min.',
    'zeit.spanne.step.hmin': '{total} min are {h} h {m} min.',
    'zeit.spanne.step.hmin.spoken':
      '{total} minutes are {h, plural, one {# hour} other {# hours}} and {m, plural, one {# minute} other {# minutes}}.',
    'zeit.spanne.hint1': 'First jump to the next full hour.',
    'zeit.spanne.hint2': 'From {start} to {full}: how many minutes?',
    'zeit.hmin.lesson.explain1': 'An hour has 60 minutes. Two hours have 2 · 60 = 120 minutes.',
    'zeit.hmin.lesson.explain2':
      'For 2 h 15 min, first turn the hours into minutes: 120 min. Then add the 15 min: 135 min.',
    'zeit.hmin.lesson.practice': 'Your turn.',
    'zeit.spanne.lesson.explain1':
      'How long is it from 14:35 to 15:20? First jump to the full hour: from 14:35 to 15:00 is 25 min.',
    'zeit.spanne.lesson.explain2': 'Then from 15:00 to 15:20: 20 min. Together 25 + 20 = 45 min.',
    'zeit.spanne.lesson.explain3':
      'Never subtract clock times like numbers: 1520 − 1435 = 85 is wrong, because an hour has only 60 minutes.',
    'zeit.spanne.lesson.practice': 'Your turn.',
    'zeit.spannen.summary.h-main': 'Hours and minutes',
    'zeit.spannen.summary.rule': '1 h = 60 min',
    'zeit.spannen.summary.convert': 'Hours into minutes: the hours times 60, then add the minutes.',
    'zeit.spannen.summary.h-span': 'From one clock time to another',
    'zeit.spannen.summary.span':
      'On the time line, jump to the full hour, then over the full hours, then to the end. Add up the jumps.',
    'zeit.spannen.summary.check': 'Check: is the span shorter or longer than an hour?',
    'zeit.spannen.use.film.who': 'At the cinema',
    'zeit.spannen.use.film.said':
      'The film starts at 14:35 and ends at 16:10. It lasts 1 h 35 min, that is 95 minutes.',
    'zeit.spannen.use.baker.who': 'Baker and confectioner (EFZ)',
    'zeit.spannen.use.baker.said':
      'The dough rests from 6:40 to 8:05. Only then does the baker shape the loaves: 85 minutes of rest.',
  },
  rm: {
    'zeit.hmin.prompt': 'Quantas minutas èn {h} h {m} min?',
    'zeit.hmin.prompt.spoken':
      'Quantas minutas èn {h, plural, one {# ura} other {# uras}} e {m, plural, one {# minuta} other {# minutas}}?',
    'zeit.hmin.prompt.whole': 'Quantas minutas èn {h} h?',
    'zeit.hmin.prompt.whole.spoken': 'Quantas minutas èn {h, plural, one {# ura} other {# uras}}?',
    'zeit.hmin.fb.hundred': "In'ura ha 60 minutas, betg 100. Quinta {h} · 60.",
    'zeit.hmin.fb.add-numbers':
      "{h} h èn bler dapli che {h} minutas. Mida l'emprim las uras en minutas.",
    'zeit.hmin.step.hours': '1 h = 60 min, pia {h} h = {hm} min.',
    'zeit.hmin.step.add': '{hm} min + {m} min = {total} min.',
    'zeit.hmin.hint1': "Quantas minutas ha in'ura?",
    'zeit.hmin.hint2': 'Quinta {h} · 60 e lura agiunta las minutas.',
    'zeit.spanne.prompt': 'Da {start} fin {end}: quantas minutas èn quai?',
    'zeit.spanne.fb.decimal':
      "Uras na pon ins betg subtrahar sco dumbers: in'ura ha 60 minutas. Siglia l'emprim fin a l'ura plaina.",
    'zeit.spanne.fb.minutes-only': "Na emblida betg l'ura plaina: siglia l'emprim fin {full}.",
    'zeit.spanne.fb.hour-only':
      "Guarda er las minutas: siglia dal cumenzament a l'ura plaina e da là a la fin.",
    'zeit.spanne.step.to-full': "Da {from} fin a l'ura plaina {to}: {min} min.",
    'zeit.spanne.step.hours': 'Da {from} fin {to}: {h} h = {min} min.',
    'zeit.spanne.step.jump': 'Da {from} fin {to}: {min} min.',
    'zeit.spanne.step.sum': 'Ensemen: {parts} = {total} min.',
    'zeit.spanne.step.total': 'La durada è {total} min.',
    'zeit.spanne.step.hmin': '{total} min èn {h} h {m} min.',
    'zeit.spanne.step.hmin.spoken':
      '{total} minutas èn {h, plural, one {# ura} other {# uras}} e {m, plural, one {# minuta} other {# minutas}}.',
    'zeit.spanne.hint1': "Siglia l'emprim fin a la proxima ura plaina.",
    'zeit.spanne.hint2': 'Da {start} fin {full}: quantas minutas?',
    'zeit.hmin.lesson.explain1': "In'ura ha 60 minutas. Duas uras han 2 · 60 = 120 minutas.",
    'zeit.hmin.lesson.explain2':
      "Tar 2 h 15 min midas ti l'emprim las uras: 120 min. Lura agiuntas ti las 15 min: 135 min.",
    'zeit.hmin.lesson.practice': 'Ussa ti.',
    'zeit.spanne.lesson.explain1':
      "Quant ditg dura quai da 14:35 fin 15:20? Siglia l'emprim fin a l'ura plaina: da 14:35 fin 15:00 èn quai 25 min.",
    'zeit.spanne.lesson.explain2': 'Lura da 15:00 fin 15:20: 20 min. Ensemen 25 + 20 = 45 min.',
    'zeit.spanne.lesson.explain3':
      "Na subtrahescha mai uras sco dumbers: 1520 − 1435 = 85 è fallà, perquai ch'in'ura ha mo 60 minutas.",
    'zeit.spanne.lesson.practice': 'Ussa ti.',
    'zeit.spannen.summary.h-main': 'Uras e minutas',
    'zeit.spannen.summary.rule': '1 h = 60 min',
    'zeit.spannen.summary.convert':
      'Uras en minutas: las uras giada 60, lura agiuntar las minutas.',
    'zeit.spannen.summary.h-span': "Dad in'ura a l'autra",
    'zeit.spannen.summary.span':
      "Siglia sin la lingia dal temp fin a l'ura plaina, lura sur las uras plainas, lura fin a la fin. Fa la summa dals sigls.",
    'zeit.spannen.summary.check': "Controllescha: è la durada pli curta u pli lunga ch'in'ura?",
    'zeit.spannen.use.film.who': 'En il kino',
    'zeit.spannen.use.film.said':
      'Il film cumenza a las 14:35 e finescha a las 16:10. El dura 1 h 35 min, pia 95 minutas.',
    'zeit.spannen.use.baker.who': 'Pastiera-cundiradra EFZ',
    'zeit.spannen.use.baker.said':
      'La pasta ruaussa da 6:40 fin 8:05. Pir lura furma la pastiera ils paups: 85 minutas ruaus.',
  },
}
