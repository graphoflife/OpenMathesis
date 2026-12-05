/**
 * Messages of `num.add100.cross` and `num.missing100` (adding with crossing,
 * completing and missing numbers). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const crossMessages: Messages = {
  'de-CH': {
    'num.add100.cross.step.fill':
      '{fill, plural, one {Von {from} bis {ten} fehlt #.} other {Von {from} bis {ten} fehlen #.}}',
    'num.add100.cross.step.almost': '{b} ist fast {round}. Rechne zuerst plus {round}: {eq}',
    'num.add100.cross.step.take-back':
      'Du hast {k} zu viel dazugerechnet. Nimm {k} wieder weg: {eq}',
    'num.add100.cross.step.ones-first': 'Lege zuerst die Einer zusammen: {eq}',
    'num.add100.cross.step.bundle':
      'Das sind {ones} Einer. Bündle 10 Einer zu einem neuen Zehner. {rest, plural, one {Es bleibt # Einer.} other {Es bleiben # Einer.}}',
    'num.add100.cross.step.count-tens':
      '{kb, plural, =0 {{ka} Zehner und der neue Zehner sind {kx} Zehner.} other {{ka} Zehner, {kb} Zehner und der neue Zehner sind {kx} Zehner.}} {rest, plural, one {Dazu kommt # Einer.} other {Dazu kommen # Einer.}}',
    'num.add100.cross.story.pages':
      'Du hast schon {a} Seiten gelesen. Heute liest du noch {b} Seiten. Wie viele Seiten hast du jetzt gelesen?',
    'num.add100.cross.story.savings':
      'Du hast {a} Franken gespart. Zum Geburtstag bekommst du {b} Franken. Wie viele Franken hast du jetzt?',
    'num.add100.cross.story.bus':
      'Im ersten Postauto fahren {a} Kinder mit, im zweiten {b} Kinder. Wie viele Kinder sind es zusammen?',
    'num.add100.cross.hint.story': 'Schreibe die Geschichte als Plusaufgabe.',
    'num.add100.cross.hint.to-ten': 'Rechne zuerst bis zum nächsten Zehner nach {a}.',
    'num.add100.cross.hint.rest': '{eq}. Wie viel musst du dann noch dazurechnen?',
    'num.add100.cross.hint.too-much':
      'Rechne zuerst {expr}. Wie viel hast du zu viel dazugerechnet?',
    'num.add100.cross.hint.ones-first': 'Lege zuerst die Einer zusammen.',
    'num.add100.cross.hint.bundle':
      'Sind es 10 Einer oder mehr? Dann bündle 10 Einer zu einem Zehner.',
    'num.add100.cross.hint.tens-first':
      'Zerlege {b} in {tens} und den Rest. Rechne zuerst plus {tens}.',
    'num.add100.cross.hint.ones':
      '{expr}: Geh zuerst bis {ten}. Wie viel musst du dann noch dazurechnen?',
    'num.add100.cross.feedback.ten-not-carried':
      'Bei den Einern: {eq}. {rest, plural, =0 {Das ist ein neuer Zehner.} other {Das sind ein neuer Zehner und # Einer.}} Zähle den neuen Zehner bei den Zehnern dazu.',
    'num.add100.cross.lesson.tens':
      '38 plus 27: Start bei 38. Rechne zuerst plus 20: Spring auf 58.',
    'num.add100.cross.lesson.ten':
      'Jetzt noch plus 7. Mit 2 kommst du genau auf 60. Es bleiben noch 5: von 60 auf 65. Also {eq}.',
    'num.add100.cross.lesson.blocks':
      '38 plus 27 mit Stangen und Würfeln: 3 Stangen und 2 Stangen sind 5 Stangen. 8 Würfel und 7 Würfel sind 15 Würfel.',
    'num.add100.cross.lesson.bundle':
      'Bündle 10 Würfel zu einer neuen Stange. Jetzt hast du 6 Stangen und 5 Würfel. Also {eq}.',
    'num.add100.cross.lesson.size':
      'Prüfe die Grösse: {eq}. 38 plus 27 ist mehr als 58. Darum kann 55 nicht stimmen.',

    'num.missing100.story.change':
      'Schuhe kosten {a} Franken. Du bezahlst mit einer 100-Franken-Note. Wie viele Franken bekommst du zurück?',
    'num.missing100.story.game':
      'Beim Leiterlispiel steht deine Figur auf Feld {a}. Das Ziel ist Feld 100. Wie viele Felder sind es noch bis zum Ziel?',
    'num.missing100.story.save':
      'Du hast {a} Franken gespart. Ein Trottinett kostet {c} Franken. Wie viele Franken fehlen dir noch?',
    'num.missing100.story.more':
      'Das rote Band ist {a} Zentimeter lang, das blaue {c} Zentimeter. Wie viele Zentimeter ist das blaue Band länger?',
    'num.missing100.story.spent':
      'Im Portemonnaie sind {a} Franken. Nach dem Einkaufen sind es noch {c} Franken. Wie viele Franken hast du ausgegeben?',
    'num.missing100.story.before':
      'Du kaufst ein Buch für {b} Franken. Danach hast du noch {c} Franken. Wie viele Franken hattest du vorher?',
    'num.missing100.step.add': 'Rechne: {eq}',
    'num.missing100.step.count-up': 'Zähle von {from} bis {to} hoch.',
    'num.missing100.hint.tens': 'Zähle in Zehnerschritten von {from} bis {to}.',
    'num.missing100.hint.next-ten': 'Zähle zuerst von {from} bis zum nächsten Zehner.',
    'num.missing100.feedback.tens-to-ten':
      'Prüfe: {eq}. Das ist mehr als 100. Die Einer geben zusammen schon einen Zehner. Darum brauchen die Zehner nur noch bis 9.',
    'num.missing100.feedback.jump-lost':
      '{small, plural, one {Von {from} bis {ten} ist es auch noch #.} other {Von {from} bis {ten} sind es auch noch #.}} Zähle alle Sprünge zusammen.',
    'num.missing100.lesson.fill':
      'Von 38 bis 100? Zuerst bis zum nächsten Zehner: 38 und 2 sind 40. Von 40 bis 100 sind es 6 Zehner, also 60. Zusammen 2 und 60: {eq}.',
    'num.missing100.lesson.check':
      'Probe: {eq}. Bei den Einern sind 8 und 2 ein Zehner. Bei den Zehnern sind 3, 6 und dieser Zehner zusammen 10 Zehner, also 100.',
  },
  'fr-CH': {
    'num.add100.cross.step.fill': 'De {from} à {ten}, il manque {fill}.',
    'num.add100.cross.step.almost': `{b}, c’est presque {round}. Ajoute d’abord {round}${NBSP}: {eq}`,
    'num.add100.cross.step.take-back': `Tu as ajouté {k} de trop. Enlève {k}${NBSP}: {eq}`,
    'num.add100.cross.step.ones-first': `Mets d’abord les unités ensemble${NBSP}: {eq}`,
    'num.add100.cross.step.bundle':
      'Cela fait {ones} unités. Groupe 10 unités en une nouvelle dizaine. {rest, plural, one {Il reste # unité.} other {Il reste # unités.}}',
    'num.add100.cross.step.count-tens':
      '{kb, plural, =0 {{ka, plural, one {# dizaine} other {# dizaines}} et la nouvelle dizaine font {kx} dizaines.} other {{ka, plural, one {# dizaine} other {# dizaines}}, {kb, plural, one {# dizaine} other {# dizaines}} et la nouvelle dizaine font {kx} dizaines.}} {rest, plural, one {Et encore # unité.} other {Et encore # unités.}}',
    'num.add100.cross.story.pages': `Tu as déjà lu {a} pages. Aujourd’hui, tu lis encore {b} pages. Combien de pages as-tu lues maintenant${NNBSP}?`,
    'num.add100.cross.story.savings': `Tu as économisé {a} francs. Pour ton anniversaire, tu reçois {b} francs. Combien de francs as-tu maintenant${NNBSP}?`,
    'num.add100.cross.story.bus': `Dans le premier car postal, il y a {a} enfants, dans le deuxième {b} enfants. Combien d’enfants y a-t-il en tout${NNBSP}?`,
    'num.add100.cross.hint.story': 'Écris l’histoire comme un calcul avec plus.',
    'num.add100.cross.hint.to-ten': 'Calcule d’abord jusqu’à la prochaine dizaine après {a}.',
    'num.add100.cross.hint.rest': `{eq}. Combien dois-tu encore ajouter${NNBSP}?`,
    'num.add100.cross.hint.too-much': `Calcule d’abord {expr}. Combien as-tu ajouté de trop${NNBSP}?`,
    'num.add100.cross.hint.ones-first': 'Mets d’abord les unités ensemble.',
    'num.add100.cross.hint.bundle': `Y a-t-il 10 unités ou plus${NNBSP}? Alors groupe 10 unités en une dizaine.`,
    'num.add100.cross.hint.tens-first':
      'Décompose {b} en {tens} et le reste. Ajoute d’abord {tens}.',
    'num.add100.cross.hint.ones': `{expr}${NBSP}: va d’abord jusqu’à {ten}. Combien dois-tu encore ajouter${NNBSP}?`,
    'num.add100.cross.feedback.ten-not-carried': `Aux unités${NBSP}: {eq}. {rest, plural, =0 {C’est une nouvelle dizaine.} one {C’est une nouvelle dizaine et # unité.} other {C’est une nouvelle dizaine et # unités.}} Ajoute la nouvelle dizaine aux dizaines.`,
    'num.add100.cross.lesson.tens': `38 plus 27${NBSP}: pars de 38. Ajoute d’abord 20${NBSP}: saute à 58.`,
    'num.add100.cross.lesson.ten': `Puis encore plus 7. Avec 2, tu arrives juste à 60. Il reste encore 5${NBSP}: de 60 à 65. Donc {eq}.`,
    'num.add100.cross.lesson.blocks': `38 plus 27 avec des barres et des cubes${NBSP}: 3 barres et 2 barres font 5 barres. 8 cubes et 7 cubes font 15 cubes.`,
    'num.add100.cross.lesson.bundle':
      'Groupe 10 cubes en une nouvelle barre. Maintenant, tu as 6 barres et 5 cubes. Donc {eq}.',
    'num.add100.cross.lesson.size': `Vérifie la grandeur${NBSP}: {eq}. 38 plus 27, c’est plus que 58. Donc 55 ne peut pas être juste.`,

    'num.missing100.story.change': `Des chaussures coûtent {a} francs. Tu paies avec un billet de 100 francs. Combien de francs te rend-on${NNBSP}?`,
    'num.missing100.story.game': `Au jeu des échelles, ton pion est sur la case {a}. L’arrivée est la case 100. Combien de cases reste-t-il jusqu’à l’arrivée${NNBSP}?`,
    'num.missing100.story.save': `Tu as économisé {a} francs. Une trottinette coûte {c} francs. Combien de francs te manque-t-il encore${NNBSP}?`,
    'num.missing100.story.more': `Le ruban rouge mesure {a} centimètres, le bleu {c} centimètres. De combien de centimètres le ruban bleu est-il plus long${NNBSP}?`,
    'num.missing100.story.spent': `Dans le porte-monnaie, il y a {a} francs. Après les courses, il reste {c} francs. Combien de francs as-tu dépensés${NNBSP}?`,
    'num.missing100.story.before': `Tu achètes un livre pour {b} francs. Ensuite, il te reste {c} francs. Combien de francs avais-tu avant${NNBSP}?`,
    'num.missing100.step.add': `Calcule${NBSP}: {eq}`,
    'num.missing100.step.count-up': 'Compte de {from} jusqu’à {to}.',
    'num.missing100.hint.tens': 'Compte de 10 en 10 de {from} jusqu’à {to}.',
    'num.missing100.hint.next-ten': 'Compte d’abord de {from} jusqu’à la prochaine dizaine.',
    'num.missing100.feedback.tens-to-ten': `Vérifie${NBSP}: {eq}. C’est plus que 100. Les unités font déjà ensemble une dizaine. Donc les dizaines ne vont que jusqu’à 9.`,
    'num.missing100.feedback.jump-lost':
      'De {from} à {ten}, il y a encore {small}. Additionne tous les sauts.',
    'num.missing100.lesson.fill': `De 38 à 100${NNBSP}? D’abord jusqu’à la prochaine dizaine${NBSP}: 38 et 2 font 40. De 40 à 100, il y a 6 dizaines, donc 60. Ensemble, 2 et 60${NBSP}: {eq}.`,
    'num.missing100.lesson.check': `Vérification${NBSP}: {eq}. Aux unités, 8 et 2 font une dizaine. Aux dizaines, 3, 6 et cette dizaine font ensemble 10 dizaines, donc 100.`,
  },
  'it-CH': {
    'num.add100.cross.step.fill':
      '{fill, plural, one {Da {from} a {ten} manca #.} other {Da {from} a {ten} mancano #.}}',
    'num.add100.cross.step.almost': '{b} è quasi {round}. Aggiungi prima {round}: {eq}',
    'num.add100.cross.step.take-back': 'Hai aggiunto {k} di troppo. Togli {k}: {eq}',
    'num.add100.cross.step.ones-first': 'Metti prima insieme le unità: {eq}',
    'num.add100.cross.step.bundle':
      'Sono {ones} unità. Raggruppa 10 unità in una nuova decina. {rest, plural, one {Resta # unità.} other {Restano # unità.}}',
    'num.add100.cross.step.count-tens':
      '{kb, plural, =0 {{ka, plural, one {# decina} other {# decine}} e la nuova decina fanno {kx} decine.} other {{ka, plural, one {# decina} other {# decine}}, {kb, plural, one {# decina} other {# decine}} e la nuova decina fanno {kx} decine.}} E ancora {rest} unità.',
    'num.add100.cross.story.pages':
      'Hai già letto {a} pagine. Oggi leggi ancora {b} pagine. Quante pagine hai letto ora?',
    'num.add100.cross.story.savings':
      'Hai risparmiato {a} franchi. Per il compleanno ricevi {b} franchi. Quanti franchi hai ora?',
    'num.add100.cross.story.bus':
      'Nel primo autopostale viaggiano {a} bambini, nel secondo {b} bambini. Quanti bambini sono in tutto?',
    'num.add100.cross.hint.story': 'Scrivi la storia come un’addizione.',
    'num.add100.cross.hint.to-ten': 'Calcola prima fino alla prossima decina dopo {a}.',
    'num.add100.cross.hint.rest': '{eq}. Quanto devi ancora aggiungere?',
    'num.add100.cross.hint.too-much': 'Calcola prima {expr}. Quanto hai aggiunto di troppo?',
    'num.add100.cross.hint.ones-first': 'Metti prima insieme le unità.',
    'num.add100.cross.hint.bundle':
      'Sono 10 unità o di più? Allora raggruppa 10 unità in una decina.',
    'num.add100.cross.hint.tens-first': 'Scomponi {b} in {tens} e il resto. Aggiungi prima {tens}.',
    'num.add100.cross.hint.ones': '{expr}: vai prima fino a {ten}. Quanto devi ancora aggiungere?',
    'num.add100.cross.feedback.ten-not-carried':
      'Alle unità: {eq}. {rest, plural, =0 {È una nuova decina.} other {Sono una nuova decina e # unità.}} Aggiungi la nuova decina alle decine.',
    'num.add100.cross.lesson.tens': '38 più 27: parti da 38. Aggiungi prima 20: salta a 58.',
    'num.add100.cross.lesson.ten':
      'Poi ancora più 7. Con 2 arrivi giusto a 60. Restano ancora 5: da 60 a 65. Quindi {eq}.',
    'num.add100.cross.lesson.blocks':
      '38 più 27 con barrette e cubetti: 3 barrette e 2 barrette fanno 5 barrette. 8 cubetti e 7 cubetti fanno 15 cubetti.',
    'num.add100.cross.lesson.bundle':
      'Raggruppa 10 cubetti in una nuova barretta. Ora hai 6 barrette e 5 cubetti. Quindi {eq}.',
    'num.add100.cross.lesson.size':
      'Controlla la grandezza: {eq}. 38 più 27 è più di 58. Quindi 55 non può essere giusto.',

    'num.missing100.story.change':
      'Le scarpe costano {a} franchi. Paghi con una banconota da 100 franchi. Quanti franchi ricevi di resto?',
    'num.missing100.story.game':
      'Nel gioco delle scale la tua pedina è sulla casella {a}. L’arrivo è la casella 100. Quante caselle mancano all’arrivo?',
    'num.missing100.story.save':
      'Hai risparmiato {a} franchi. Un monopattino costa {c} franchi. Quanti franchi ti mancano ancora?',
    'num.missing100.story.more':
      'Il nastro rosso è lungo {a} centimetri, quello blu {c} centimetri. Di quanti centimetri è più lungo il nastro blu?',
    'num.missing100.story.spent':
      'Nel borsellino ci sono {a} franchi. Dopo la spesa restano {c} franchi. Quanti franchi hai speso?',
    'num.missing100.story.before':
      'Compri un libro per {b} franchi. Dopo ti restano {c} franchi. Quanti franchi avevi prima?',
    'num.missing100.step.add': 'Calcola: {eq}',
    'num.missing100.step.count-up': 'Conta da {from} fino a {to}.',
    'num.missing100.hint.tens': 'Conta di dieci in dieci da {from} fino a {to}.',
    'num.missing100.hint.next-ten': 'Conta prima da {from} fino alla prossima decina.',
    'num.missing100.feedback.tens-to-ten':
      'Controlla: {eq}. È più di 100. Le unità insieme fanno già una decina. Perciò le decine arrivano solo fino a 9.',
    'num.missing100.feedback.jump-lost':
      '{small, plural, one {Da {from} a {ten} c’è ancora #.} other {Da {from} a {ten} ci sono ancora #.}} Somma tutti i salti.',
    'num.missing100.lesson.fill':
      'Da 38 a 100? Prima fino alla prossima decina: 38 e 2 fanno 40. Da 40 a 100 ci sono 6 decine, cioè 60. Insieme 2 e 60: {eq}.',
    'num.missing100.lesson.check':
      'Prova: {eq}. Alle unità 8 e 2 fanno una decina. Alle decine 3, 6 e questa decina fanno insieme 10 decine, cioè 100.',
  },
  en: {
    'num.add100.cross.step.fill': 'From {from} to {ten} is {fill}.',
    'num.add100.cross.step.almost': '{b} is almost {round}. Add {round} first: {eq}',
    'num.add100.cross.step.take-back': 'You added {k} too many. Take {k} away again: {eq}',
    'num.add100.cross.step.ones-first': 'Put the ones together first: {eq}',
    'num.add100.cross.step.bundle':
      'That is {ones} ones. Bundle 10 ones into a new ten. {rest, plural, one {# one is left.} other {# ones are left.}}',
    'num.add100.cross.step.count-tens':
      '{kb, plural, =0 {{ka, plural, one {# ten} other {# tens}} and the new ten make {kx} tens.} other {{ka, plural, one {# ten} other {# tens}}, {kb, plural, one {# ten} other {# tens}} and the new ten make {kx} tens.}} {rest, plural, one {And # one.} other {And # ones.}}',
    'num.add100.cross.story.pages':
      'You have already read {a} pages. Today you read {b} more pages. How many pages have you read now?',
    'num.add100.cross.story.savings':
      'You have saved {a} francs. For your birthday you get {b} francs. How many francs do you have now?',
    'num.add100.cross.story.bus':
      'There are {a} children in the first post bus and {b} children in the second. How many children are there altogether?',
    'num.add100.cross.hint.story': 'Write the story as a plus task.',
    'num.add100.cross.hint.to-ten': 'First go up to the next ten after {a}.',
    'num.add100.cross.hint.rest': '{eq}. How much more do you need to add?',
    'num.add100.cross.hint.too-much': 'Work out {expr} first. How much too much did you add?',
    'num.add100.cross.hint.ones-first': 'Put the ones together first.',
    'num.add100.cross.hint.bundle': 'Are there 10 ones or more? Then bundle 10 ones into a ten.',
    'num.add100.cross.hint.tens-first': 'Split {b} into {tens} and the rest. Add {tens} first.',
    'num.add100.cross.hint.ones': '{expr}: go up to {ten} first. How much more do you need to add?',
    'num.add100.cross.feedback.ten-not-carried':
      'In the ones: {eq}. {rest, plural, =0 {That is a new ten.} one {That is a new ten and # one.} other {That is a new ten and # ones.}} Add the new ten to the tens.',
    'num.add100.cross.lesson.tens': '38 plus 27: start at 38. Add 20 first: jump to 58.',
    'num.add100.cross.lesson.ten':
      'Now add 7 more. 2 take you exactly to 60. 5 are still left: from 60 to 65. So {eq}.',
    'num.add100.cross.lesson.blocks':
      '38 plus 27 with rods and cubes: 3 rods and 2 rods make 5 rods. 8 cubes and 7 cubes make 15 cubes.',
    'num.add100.cross.lesson.bundle':
      'Bundle 10 cubes into a new rod. Now you have 6 rods and 5 cubes. So {eq}.',
    'num.add100.cross.lesson.size':
      'Check the size: {eq}. 38 plus 27 is more than 58. So 55 cannot be right.',

    'num.missing100.story.change':
      'Shoes cost {a} francs. You pay with a 100-franc note. How many francs do you get back?',
    'num.missing100.story.game':
      'In the ladder game your counter is on square {a}. The goal is square 100. How many squares are left to the goal?',
    'num.missing100.story.save':
      'You have saved {a} francs. A scooter costs {c} francs. How many more francs do you need?',
    'num.missing100.story.more':
      'The red ribbon is {a} centimetres long, the blue one {c} centimetres. How many centimetres longer is the blue ribbon?',
    'num.missing100.story.spent':
      'There are {a} francs in the purse. After shopping there are {c} francs left. How many francs did you spend?',
    'num.missing100.story.before':
      'You buy a book for {b} francs. Afterwards you have {c} francs left. How many francs did you have before?',
    'num.missing100.step.add': 'Work it out: {eq}',
    'num.missing100.step.count-up': 'Count up from {from} to {to}.',
    'num.missing100.hint.tens': 'Count in tens from {from} to {to}.',
    'num.missing100.hint.next-ten': 'First count from {from} to the next ten.',
    'num.missing100.feedback.tens-to-ten':
      'Check: {eq}. That is more than 100. The ones together already make a ten. So the tens only go up to 9.',
    'num.missing100.feedback.jump-lost':
      '{small, plural, one {From {from} to {ten} there is # more.} other {From {from} to {ten} there are # more.}} Add all the jumps together.',
    'num.missing100.lesson.fill':
      'From 38 to 100? First to the next ten: 38 and 2 make 40. From 40 to 100 are 6 tens, that is 60. Together 2 and 60: {eq}.',
    'num.missing100.lesson.check':
      'Check: {eq}. In the ones, 8 and 2 make a ten. In the tens, 3, 6 and that ten make 10 tens together, that is 100.',
  },
  rm: {
    'num.add100.cross.step.fill':
      '{fill, plural, one {Da {from} fin {ten} manca #.} other {Da {from} fin {ten} mancan #.}}',
    'num.add100.cross.step.almost': '{b} è quasi {round}. Quinta l’emprim plus {round}: {eq}',
    'num.add100.cross.step.take-back':
      'Ti has quintà vitiers {k} memia bler. Prenda puspè davent {k}: {eq}',
    'num.add100.cross.step.ones-first': 'Metta l’emprim ensemen las unitads: {eq}',
    'num.add100.cross.step.bundle':
      'Quai èn {ones} unitads. Gruppescha 10 unitads ad ina nova dieschina. {rest, plural, one {I resta # unitad.} other {I restan # unitads.}}',
    'num.add100.cross.step.count-tens':
      '{kb, plural, =0 {{ka, plural, one {# dieschina} other {# dieschinas}} e la nova dieschina fan {kx} dieschinas.} other {{ka, plural, one {# dieschina} other {# dieschinas}}, {kb, plural, one {# dieschina} other {# dieschinas}} e la nova dieschina fan {kx} dieschinas.}} {rest, plural, one {Ed anc # unitad.} other {Ed anc # unitads.}}',
    'num.add100.cross.story.pages':
      'Ti has gia legì {a} paginas. Oz legias ti anc {b} paginas. Quantas paginas has ti legì ussa?',
    'num.add100.cross.story.savings':
      'Ti has spargnà {a} francs. Per tes anniversari survegns ti {b} francs. Quants francs has ti ussa?',
    'num.add100.cross.story.bus':
      'En l’emprim auto da posta èn {a} uffants, en il segund {b} uffants. Quants uffants èn quai ensemen?',
    'num.add100.cross.hint.story': 'Scriva l’istorgia sco quint plus.',
    'num.add100.cross.hint.to-ten': 'Quinta l’emprim fin la proxima dieschina suenter {a}.',
    'num.add100.cross.hint.rest': '{eq}. Quant stos ti anc quintar vitiers?',
    'num.add100.cross.hint.too-much':
      'Quinta l’emprim {expr}. Quant has ti quintà vitiers memia bler?',
    'num.add100.cross.hint.ones-first': 'Metta l’emprim ensemen las unitads.',
    'num.add100.cross.hint.bundle':
      'Èn quai 10 unitads u dapli? Lura gruppescha 10 unitads ad ina dieschina.',
    'num.add100.cross.hint.tens-first':
      'Decumpona {b} en {tens} ed il rest. Quinta l’emprim plus {tens}.',
    'num.add100.cross.hint.ones':
      '{expr}: va l’emprim fin {ten}. Quant stos ti anc quintar vitiers?',
    'num.add100.cross.feedback.ten-not-carried':
      'Tar las unitads: {eq}. {rest, plural, =0 {Quai è ina nova dieschina.} one {Quai è ina nova dieschina e # unitad.} other {Quai èn ina nova dieschina e # unitads.}} Quinta la nova dieschina vitiers a las dieschinas.',
    'num.add100.cross.lesson.tens':
      '38 plus 27: cumenza tar 38. Quinta l’emprim plus 20: siglia sin 58.',
    'num.add100.cross.lesson.ten':
      'Ussa anc plus 7. Cun 2 arrivas ti exact sin 60. I restan anc 5: da 60 sin 65. Pia {eq}.',
    'num.add100.cross.lesson.blocks':
      '38 plus 27 cun stangas e cubets: 3 stangas e 2 stangas fan 5 stangas. 8 cubets e 7 cubets fan 15 cubets.',
    'num.add100.cross.lesson.bundle':
      'Gruppescha 10 cubets ad ina nova stanga. Ussa has ti 6 stangas e 5 cubets. Pia {eq}.',
    'num.add100.cross.lesson.size':
      'Controllescha la grondezza: {eq}. 38 plus 27 è dapli che 58. Perquai na po 55 betg esser correct.',

    'num.missing100.story.change':
      'Calzers costan {a} francs. Ti pajas cun ina bancnota da 100 francs. Quants francs survegns ti enavos?',
    'num.missing100.story.game':
      'Tar il gieu da las stgalas stat tia figura sin il champ {a}. La finamira è il champ 100. Quants champs mancan anc fin la finamira?',
    'num.missing100.story.save':
      'Ti has spargnà {a} francs. In trottinet custa {c} francs. Quants francs ta mancan anc?',
    'num.missing100.story.more':
      'La bindella cotschna è {a} centimeters lunga, la blaua {c} centimeters. Per quants centimeters è la bindella blaua pli lunga?',
    'num.missing100.story.spent':
      'En la bursa èn {a} francs. Suenter la cumpra restan anc {c} francs. Quants francs has ti spendì?',
    'num.missing100.story.before':
      'Ti cumpras in cudesch per {b} francs. Suenter has ti anc {c} francs. Quants francs avevas ti avant?',
    'num.missing100.step.add': 'Quinta: {eq}',
    'num.missing100.step.count-up': 'Dumbra da {from} fin {to}.',
    'num.missing100.hint.tens': 'Dumbra en pass da diesch da {from} fin {to}.',
    'num.missing100.hint.next-ten': 'Dumbra l’emprim da {from} fin la proxima dieschina.',
    'num.missing100.feedback.tens-to-ten':
      'Controllescha: {eq}. Quai è dapli che 100. Las unitads fan ensemen gia ina dieschina. Perquai van las dieschinas mo fin 9.',
    'num.missing100.feedback.jump-lost':
      '{small, plural, one {Da {from} fin {ten} è quai era anc #.} other {Da {from} fin {ten} èn quai era anc #.}} Quinta ensemen tut ils sigls.',
    'num.missing100.lesson.fill':
      'Da 38 fin 100? L’emprim fin la proxima dieschina: 38 e 2 fan 40. Da 40 fin 100 èn quai 6 dieschinas, pia 60. Ensemen 2 e 60: {eq}.',
    'num.missing100.lesson.check':
      'Cumprova: {eq}. Tar las unitads fan 8 e 2 ina dieschina. Tar las dieschinas fan 3, 6 e questa dieschina ensemen 10 dieschinas, pia 100.',
  },
}
