/**
 * Messages of qty.money (vocabulary: theory.md section 9). Money is written "Fr. 3.50", whole
 * francs "Fr. 8.–"; years 1–2 hints follow docs/authoring/young-learners.md.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

/** "1 franc", "3 francs" (and so on) for the `francs` number, per language. */
const FR_F = '{francs, plural, one {# franc} other {# francs}}'
const IT_F = '{francs, plural, one {# franco} other {# franchi}}'
const RM_F = '{francs, plural, one {# franc} other {# francs}}'

export const messages: Messages = {
  'de-CH': {
    'qty.money.fr-rp': '{francs} Fr. {rappen} Rp.',
    'qty.money.fr-rp.spoken': '{francs} Franken {rappen} Rappen',
    'qty.money.plus': '{a} + {b}',
    'qty.money.plus.spoken': '{a} plus {b}',

    'qty.money.count.prompt': 'Wie viel Geld ist das?',
    'qty.money.count.step.largest': 'Beginne mit dem grössten Stück. Zähle weiter: {list}.',
    'qty.money.count.step.largest-rp':
      'Beginne mit der grössten Münze. Zähle weiter: {list} Rappen.',
    'qty.money.count.step.total': 'Zusammen sind es {total}.',
    'qty.money.count.step.francs': 'Zuerst die Franken: {list}. Das sind {total}.',
    'qty.money.count.step.rappen': 'Dann die Rappen: {list}. Das sind {total}.',
    'qty.money.count.step.bundle': '100 Rappen sind 1 Franken. {rappen} sind also {split}.',
    'qty.money.count.step.together': 'Zusammen sind es {total}.',
    'qty.money.count.hint.francs-first': 'Zähle zuerst die Franken.',
    'qty.money.count.hint.rappen-then': 'Zähle dann die Rappen.',
    'qty.money.count.hint.note-first': 'Zähle zuerst die Noten.',
    'qty.money.count.hint.largest': 'Nimm die grösste Münze zuerst.',
    'qty.money.count.hint.start': 'Beginne mit {largest}. Zähle dann weiter.',

    'qty.money.count20.prompt.compare': 'In welchem Portemonnaie ist mehr Geld?',
    'qty.money.count20.option.first-purse': 'Im ersten',
    'qty.money.count20.option.second-purse': 'Im zweiten',
    'qty.money.count20.option.same': 'In beiden gleich viel',
    'qty.money.count20.prompt.lay': 'Welches Geld ist genau {amount}?',
    'qty.money.count20.option.first': 'Das erste',
    'qty.money.count20.option.second': 'Das zweite',
    'qty.money.count20.option.third': 'Das dritte',
    'qty.money.count20.step.purse-first': 'Im ersten Portemonnaie: {list}. Das sind {total}.',
    'qty.money.count20.step.purse-second': 'Im zweiten Portemonnaie: {list}. Das sind {total}.',
    'qty.money.count20.step.same': 'In beiden ist gleich viel Geld: {total}.',
    'qty.money.count20.step.more': '{more} ist mehr als {less}.',
    'qty.money.count20.step.set-first': 'Das erste Geld: {list}. Das sind {total}.',
    'qty.money.count20.step.set-second': 'Das zweite Geld: {list}. Das sind {total}.',
    'qty.money.count20.step.set-third': 'Das dritte Geld: {list}. Das sind {total}.',
    'qty.money.count20.step.only-first': 'Nur das erste Geld ist genau {amount}.',
    'qty.money.count20.step.only-second': 'Nur das zweite Geld ist genau {amount}.',
    'qty.money.count20.step.only-third': 'Nur das dritte Geld ist genau {amount}.',
    'qty.money.count20.hint.values': 'Schau, was auf jeder Münze und Note steht.',
    'qty.money.count20.hint.each': 'Zähle jedes Portemonnaie. Nimm die grösste Münze zuerst.',
    'qty.money.count20.hint.each-set': 'Zähle jedes Geld. Welches gibt {amount}?',
    'qty.money.count20.feedback.pieces':
      'Du hast {n} Stücke gezählt. Zähle, was auf den Stücken steht.',
    'qty.money.count20.feedback.pieces-compare':
      'Mehr Stücke sind nicht immer mehr Geld. Zähle die Franken.',
    'qty.money.count20.feedback.note': 'Die Note ist 10 Franken wert, nicht 1 Franken.',
    'qty.money.count20.lesson.explain':
      'Zähle Geld vom grössten Stück an: 10, 15, 17, 18. Das sind 18 Franken.',

    'qty.money.count100.prompt.frrp': 'Wie viel Geld ist das? Schreibe Franken und Rappen.',
    'qty.money.count100.prompt.missing': 'Wie viel fehlt noch bis {goal}?',
    'qty.money.count100.step.have': 'Das Geld im Bild: {list}. Das sind {total}.',
    'qty.money.count100.step.up': 'Von {have} bis {goal} fehlen noch {missing}.',
    'qty.money.count100.hint.have': 'Zähle zuerst das Geld im Bild.',
    'qty.money.count100.hint.up': 'Zähle von {have} weiter bis {goal}.',
    'qty.money.count100.feedback.half-franc':
      'Die Münze mit ½ ist ein halber Franken. Das sind 50 Rappen.',
    'qty.money.count100.feedback.rappen-as-francs':
      'Rappen sind keine Franken. Zähle Franken und Rappen getrennt.',
    'qty.money.count100.lesson.explain':
      'Lege das Geld in zwei Reihen: oben die Franken, unten die Rappen. Zähle zuerst die Franken, dann die Rappen.',

    'qty.money.change.prompt.one':
      'Etwas kostet {price}. Du bezahlst mit {paid}. Wie viel Rückgeld bekommst du?',
    'qty.money.change.prompt.two':
      'Du kaufst {item1} für {price1} und {item2} für {price2}. Du bezahlst mit {paid}. Wie viel Rückgeld bekommst du?',
    'qty.money.change.prompt.three':
      'Du kaufst {item1} für {price1}, {item2} für {price2} und {item3} für {price3}. Du bezahlst mit {paid}. Wie viel Rückgeld bekommst du?',
    'qty.money.item.gipfeli': 'ein Gipfeli',
    'qty.money.item.apple': 'einen Apfel',
    'qty.money.item.chocolate': 'ein Schoggistängeli',
    'qty.money.item.bus': 'ein Busbillett',
    'qty.money.item.notebook': 'ein Heft',
    'qty.money.item.pencil': 'einen Farbstift',
    'qty.money.item.icecream': 'eine Glace',
    'qty.money.item.juice': 'einen Apfelsaft',
    'qty.money.item.comic': 'ein Comicheft',
    'qty.money.item.book': 'ein Buch',
    'qty.money.item.cinema': 'ein Kinobillett',
    'qty.money.item.puzzle': 'ein Puzzle',
    'qty.money.item.ball': 'einen Fussball',
    'qty.money.item.tshirt': 'ein T-Shirt',
    'qty.money.item.helmet': 'einen Velohelm',
    'qty.money.item.game': 'ein Brettspiel',
    'qty.money.change.step.total': 'Zuerst zusammenzählen: {sum} = {total}.',
    'qty.money.change.step.jump': '{from} und {jump} gibt {to}.',
    'qty.money.change.step.back': 'Du bekommst {jumps} zurück. Das sind {back}.',
    'qty.money.change.step.back-one': 'Du bekommst {back} zurück.',
    'qty.money.change.hint.total': 'Rechne zuerst: Was kostet alles zusammen?',
    'qty.money.change.hint.total-then': 'Alles kostet {total}. Zähle bis {paid} hoch.',
    'qty.money.change.hint.count-up': 'Zähle von {price} bis {paid} hoch.',
    'qty.money.change.hint.next-franc': 'Zähle zuerst bis {next}.',
    'qty.money.change.hint.how-far': 'Wie viel fehlt von {price} bis {paid}?',
    'qty.money.change.feedback.rappen-kept': 'Schau die Rappen an. Bis {next} fehlen noch {fill}.',
    'qty.money.change.feedback.borrow': 'Die Rappen stimmen. Du hast einen Franken zu viel.',
    'qty.money.change.feedback.added':
      'Du hast zusammengezählt. Du bekommst weniger zurück, als du bezahlst.',
    'qty.money.change.lesson.explain':
      'Du bezahlst Fr. 3.40 mit einer 10-Franken-Note. Die Verkäuferin zählt hoch: 60 Rappen bis Fr. 4.–, dann 6 Franken bis Fr. 10.–. Du bekommst Fr. 6.60 zurück.',
    'qty.money.change.lesson.exchange':
      'Von einer Note kannst du keine 40 Rappen wegnehmen. Wechsle zuerst einen Franken in 100 Rappen: 10 Franken sind 9 Franken und 100 Rappen.',
    'qty.money.change.lesson.exchange-take':
      'Nimm 3 Franken und 40 Rappen weg. Es bleiben 6 Franken und 60 Rappen: Fr. 6.60.',

    'qty.money.convert.prompt.to-rp': 'Wie viele Rappen sind {amount}?',
    'qty.money.convert.prompt.to-fr': 'Schreibe {amount} in Franken.',
    'qty.money.convert.prompt.same': 'Welcher Betrag ist gleich viel wie {amount}?',
    'qty.money.convert.step.hundred': '1 Franken hat 100 Rappen.',
    'qty.money.convert.step.split-rp':
      'In {amount} stecken {francs} Franken und {rappen} Rappen. Je 100 Rappen sind 1 Franken.',
    'qty.money.convert.step.split-fr':
      '{amount} sind {francs} Franken und {rappen} Rappen. Nach dem Punkt stehen die Rappen.',
    'qty.money.convert.step.zero':
      '{rappen} Rappen schreibst du mit zwei Ziffern: {digits}. Die Null hält den Platz.',
    'qty.money.convert.step.result-fr': 'Also sind {from} gleich {to}.',
    'qty.money.convert.step.result-rp':
      '{hundreds} Rappen und {rappen} Rappen sind {to}. Also sind {from} gleich {to}.',
    'qty.money.convert.hint.hundred': '1 Franken hat 100 Rappen.',
    'qty.money.convert.hint.no-francs': 'Vor dem Punkt steht 0. Es sind also nur Rappen.',
    'qty.money.convert.hint.last-two': 'Bei {amount} sind die letzten zwei Ziffern die Rappen.',
    'qty.money.convert.hint.francs-times':
      '{francs} Franken sind {francs} mal 100 Rappen. Dazu kommen {rappen} Rappen.',
    'qty.money.convert.feedback.factor-ten': '1 Franken hat 100 Rappen, nicht 10.',
    'qty.money.convert.feedback.zero-dropped':
      '{amount} sind {francs} Franken und nur {rappen} Rappen. Die Null nach dem Punkt zählt mit.',
    'qty.money.convert.feedback.one-place':
      'Nach dem Punkt stehen immer zwei Ziffern. {rappen} Rappen schreibst du so: {right}.',
    'qty.money.convert.lesson.explain':
      'Franken links, Rappen rechts. Die Rappen haben immer zwei Ziffern: 3 Franken und 5 Rappen sind Fr. 3.05.',

    'qty.money.summary.h-coins': 'Münzen und Noten',
    'qty.money.summary.coins': 'Münzen: 5, 10, 20 Rappen, ½ Franken, 1, 2 und 5 Franken.',
    'qty.money.summary.notes': 'Noten: 10, 20, 50, 100, 200 und 1000 Franken.',
    'qty.money.summary.h-count': 'Geld zählen',
    'qty.money.summary.count':
      'Zähle den Wert, nicht die Stücke. Beginne mit dem grössten Stück: 10, 15, 17, 18 Franken.',
    'qty.money.summary.h-convert': 'Franken und Rappen',
    'qty.money.summary.hundred':
      '1 Franken hat 100 Rappen. Die zwei Ziffern nach dem Punkt sind die Rappen.',
    'qty.money.summary.table':
      'Fr. 3.05 sind 3 Franken und 5 Rappen, also 305 Rappen. Die Null hält den Platz.',
    'qty.money.summary.h-change': 'Rückgeld',
    'qty.money.summary.change':
      'Zähle vom Preis bis zum bezahlten Geld hoch: zuerst bis zum nächsten Franken, dann bis zum nächsten Zehner, dann bis zum Ende.',
    'qty.money.summary.word.coin': 'Münze',
    'qty.money.summary.meaning.coin': 'Geld aus Metall, von 5 Rappen bis 5 Franken.',
    'qty.money.summary.word.note': 'Note',
    'qty.money.summary.meaning.note': 'Geld aus Papier, von 10 Franken an.',
    'qty.money.summary.word.change': 'Rückgeld',
    'qty.money.summary.meaning.change':
      'Das Geld, das du zurückbekommst, wenn du zu viel bezahlst.',
    'qty.money.summary.word.count-up': 'ergänzen',
    'qty.money.summary.meaning.count-up': 'Vom Preis bis zum bezahlten Geld hochzählen.',

    'qty.money.use.kiosk.who': 'Ein Kind am Kiosk',
    'qty.money.use.kiosk.said':
      'Es kauft ein Gipfeli für Fr. 1.20 und bezahlt mit einer 2-Franken-Münze. Es bekommt 80 Rappen zurück.',
    'qty.money.use.flea.who': 'Ein Schüler am Flohmarkt der Schule',
    'qty.money.use.flea.said':
      'Er verkauft ein Spielzeug für Fr. 3.50. Die Käuferin bezahlt mit einer 10-Franken-Note. Er zählt hoch und gibt Fr. 6.50 zurück.',
    'qty.money.use.pocket.who': 'Ein Kind, das Sackgeld spart',
    'qty.money.use.pocket.said':
      'Es legt jede Woche 5 Franken zur Seite. Ein Velohelm kostet Fr. 49.–. Nach 10 Wochen hat es 50 Franken.',
    'qty.money.use.pocket.weeks': 'Wochen',
    'qty.money.use.pocket.saved': 'Gespart',
    'qty.money.use.till.who': 'Ein Detailhandelsfachmann EFZ an der Kasse',
    'qty.money.use.till.said':
      'Der Einkauf kostet Fr. 17.35. Die Kundin bezahlt mit 50 Franken. Er zählt das Rückgeld vom Preis hoch: Fr. 32.65.',
    'qty.money.use.till.price': 'Preis',
    'qty.money.use.till.back': 'Rückgeld von 50 Franken',
    'qty.money.use.bakery.who': 'Eine Bäckerin-Konditorin EFZ im Dorfladen',
    'qty.money.use.bakery.said':
      'Eine Kundin will zwei Gipfeli zu Fr. 1.20 und ein Brot für Fr. 4.80. Die Bäckerin rechnet im Kopf: Fr. 7.20.',
  },
  'fr-CH': {
    'qty.money.fr-rp': '{francs} Fr. {rappen} ct.',
    'qty.money.fr-rp.spoken': `${FR_F} {rappen} centimes`,
    'qty.money.plus': '{a} + {b}',
    'qty.money.plus.spoken': '{a} plus {b}',

    'qty.money.count.prompt': `Combien d’argent y a-t-il${NNBSP}?`,
    'qty.money.count.step.largest': `Commence par la plus grande valeur. Continue à compter${NBSP}: {list}.`,
    'qty.money.count.step.largest-rp': `Commence par la plus grande pièce. Continue à compter${NBSP}: {list} centimes.`,
    'qty.money.count.step.total': 'En tout, cela fait {total}.',
    'qty.money.count.step.francs': `D’abord les francs${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count.step.rappen': `Puis les centimes${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count.step.bundle': '100 centimes font 1 franc. {rappen}, c’est donc {split}.',
    'qty.money.count.step.together': 'En tout, cela fait {total}.',
    'qty.money.count.hint.francs-first': 'Compte d’abord les francs.',
    'qty.money.count.hint.rappen-then': 'Puis compte les centimes.',
    'qty.money.count.hint.note-first': 'Compte d’abord les billets.',
    'qty.money.count.hint.largest': 'Prends d’abord la plus grande pièce.',
    'qty.money.count.hint.start': 'Commence par {largest}. Puis continue à compter.',

    'qty.money.count20.prompt.compare': `Dans quel porte-monnaie y a-t-il plus d’argent${NNBSP}?`,
    'qty.money.count20.option.first-purse': 'Dans le premier',
    'qty.money.count20.option.second-purse': 'Dans le deuxième',
    'qty.money.count20.option.same': 'Autant dans les deux',
    'qty.money.count20.prompt.lay': `Quel groupe fait exactement {amount}${NNBSP}?`,
    'qty.money.count20.option.first': 'Le premier',
    'qty.money.count20.option.second': 'Le deuxième',
    'qty.money.count20.option.third': 'Le troisième',
    'qty.money.count20.step.purse-first': `Dans le premier porte-monnaie${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count20.step.purse-second': `Dans le deuxième porte-monnaie${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count20.step.same': `Il y a autant d’argent dans les deux${NBSP}: {total}.`,
    'qty.money.count20.step.more': '{more}, c’est plus que {less}.',
    'qty.money.count20.step.set-first': `Le premier groupe${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count20.step.set-second': `Le deuxième groupe${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count20.step.set-third': `Le troisième groupe${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count20.step.only-first': 'Seul le premier groupe fait exactement {amount}.',
    'qty.money.count20.step.only-second': 'Seul le deuxième groupe fait exactement {amount}.',
    'qty.money.count20.step.only-third': 'Seul le troisième groupe fait exactement {amount}.',
    'qty.money.count20.hint.values': 'Lis le nombre sur chaque pièce et chaque billet.',
    'qty.money.count20.hint.each':
      'Compte chaque porte-monnaie. Prends d’abord la plus grande pièce.',
    'qty.money.count20.hint.each-set': `Compte chaque groupe. Lequel fait {amount}${NNBSP}?`,
    'qty.money.count20.feedback.pieces': 'Tu as compté {n} pièces. Compte ce qui est écrit dessus.',
    'qty.money.count20.feedback.pieces-compare':
      'Plus de pièces, ce n’est pas toujours plus d’argent. Compte les francs.',
    'qty.money.count20.feedback.note': 'Le billet vaut 10 francs, pas 1 franc.',
    'qty.money.count20.lesson.explain': `Compte l’argent en commençant par la plus grande valeur${NBSP}: 10, 15, 17, 18. Cela fait 18 francs.`,

    'qty.money.count100.prompt.frrp': `Combien d’argent y a-t-il${NNBSP}? Écris les francs et les centimes.`,
    'qty.money.count100.prompt.missing': `Combien manque-t-il encore jusqu’à {goal}${NNBSP}?`,
    'qty.money.count100.step.have': `L’argent sur l’image${NBSP}: {list}. Cela fait {total}.`,
    'qty.money.count100.step.up': 'De {have} à {goal}, il manque encore {missing}.',
    'qty.money.count100.hint.have': 'Compte d’abord l’argent sur l’image.',
    'qty.money.count100.hint.up': 'Compte de {have} jusqu’à {goal}.',
    'qty.money.count100.feedback.half-franc':
      'La pièce avec ½ est un demi-franc. Cela fait 50 centimes.',
    'qty.money.count100.feedback.rappen-as-francs':
      'Les centimes ne sont pas des francs. Compte les francs et les centimes à part.',
    'qty.money.count100.lesson.explain': `Pose l’argent en deux rangées${NBSP}: en haut les francs, en bas les centimes. Compte d’abord les francs, puis les centimes.`,

    'qty.money.change.prompt.one': `Quelque chose coûte {price}. Tu paies avec {paid}. Combien de monnaie reçois-tu${NNBSP}?`,
    'qty.money.change.prompt.two': `Tu achètes {item1} pour {price1} et {item2} pour {price2}. Tu paies avec {paid}. Combien de monnaie reçois-tu${NNBSP}?`,
    'qty.money.change.prompt.three': `Tu achètes {item1} pour {price1}, {item2} pour {price2} et {item3} pour {price3}. Tu paies avec {paid}. Combien de monnaie reçois-tu${NNBSP}?`,
    'qty.money.item.gipfeli': 'un croissant',
    'qty.money.item.apple': 'une pomme',
    'qty.money.item.chocolate': 'une barre de chocolat',
    'qty.money.item.bus': 'un billet de bus',
    'qty.money.item.notebook': 'un cahier',
    'qty.money.item.pencil': 'un crayon de couleur',
    'qty.money.item.icecream': 'une glace',
    'qty.money.item.juice': 'un jus de pomme',
    'qty.money.item.comic': 'une bande dessinée',
    'qty.money.item.book': 'un livre',
    'qty.money.item.cinema': 'un billet de cinéma',
    'qty.money.item.puzzle': 'un puzzle',
    'qty.money.item.ball': 'un ballon de foot',
    'qty.money.item.tshirt': 'un t-shirt',
    'qty.money.item.helmet': 'un casque de vélo',
    'qty.money.item.game': 'un jeu de société',
    'qty.money.change.step.total': `D’abord additionner${NBSP}: {sum} = {total}.`,
    'qty.money.change.step.jump': '{from} et {jump} font {to}.',
    'qty.money.change.step.back': 'On te rend {jumps}. Cela fait {back}.',
    'qty.money.change.step.back-one': 'On te rend {back}.',
    'qty.money.change.hint.total': `Calcule d’abord${NBSP}: combien coûte le tout${NNBSP}?`,
    'qty.money.change.hint.total-then': 'Le tout coûte {total}. Compte jusqu’à {paid}.',
    'qty.money.change.hint.count-up': 'Compte de {price} jusqu’à {paid}.',
    'qty.money.change.hint.next-franc': 'Compte d’abord jusqu’à {next}.',
    'qty.money.change.hint.how-far': `Combien manque-t-il de {price} à {paid}${NNBSP}?`,
    'qty.money.change.feedback.rappen-kept':
      'Regarde les centimes. Jusqu’à {next}, il manque {fill}.',
    'qty.money.change.feedback.borrow': 'Les centimes sont justes. Tu as un franc de trop.',
    'qty.money.change.feedback.added': 'Tu as additionné. On te rend moins que ce que tu paies.',
    'qty.money.change.lesson.explain': `Tu paies Fr. 3.40 avec un billet de 10 francs. La vendeuse complète${NBSP}: 60 centimes jusqu’à Fr. 4.–, puis 6 francs jusqu’à Fr. 10.–. On te rend Fr. 6.60.`,
    'qty.money.change.lesson.exchange': `Tu ne peux pas enlever 40 centimes d’un billet. Change d’abord un franc en 100 centimes${NBSP}: 10 francs, c’est 9 francs et 100 centimes.`,
    'qty.money.change.lesson.exchange-take': `Enlève 3 francs et 40 centimes. Il reste 6 francs et 60 centimes${NBSP}: Fr. 6.60.`,

    'qty.money.convert.prompt.to-rp': `Combien de centimes font {amount}${NNBSP}?`,
    'qty.money.convert.prompt.to-fr': 'Écris {amount} en francs.',
    'qty.money.convert.prompt.same': `Quel montant vaut autant que {amount}${NNBSP}?`,
    'qty.money.convert.step.hundred': '1 franc vaut 100 centimes.',
    'qty.money.convert.step.split-rp': `Dans {amount}, il y a ${FR_F} et {rappen} centimes. 100 centimes font chaque fois 1 franc.`,
    'qty.money.convert.step.split-fr': `{amount}, c’est ${FR_F} et {rappen} centimes. Après le point viennent les centimes.`,
    'qty.money.convert.step.zero': `Tu écris {rappen} centimes avec deux chiffres${NBSP}: {digits}. Le zéro garde la place.`,
    'qty.money.convert.step.result-fr': 'Donc {from}, c’est {to}.',
    'qty.money.convert.step.result-rp':
      '{hundreds} centimes et {rappen} centimes font {to}. Donc {from}, c’est {to}.',
    'qty.money.convert.hint.hundred': '1 franc vaut 100 centimes.',
    'qty.money.convert.hint.no-francs':
      'Devant le point, il y a 0. Ce sont donc seulement des centimes.',
    'qty.money.convert.hint.last-two':
      'Dans {amount}, les deux derniers chiffres sont les centimes.',
    'qty.money.convert.hint.francs-times': `${FR_F}, c’est {francs} fois 100 centimes. On y ajoute {rappen} centimes.`,
    'qty.money.convert.feedback.factor-ten': '1 franc vaut 100 centimes, pas 10.',
    'qty.money.convert.feedback.zero-dropped': `{amount}, c’est ${FR_F} et seulement {rappen} centimes. Le zéro après le point compte.`,
    'qty.money.convert.feedback.one-place': `Après le point, il y a toujours deux chiffres. Tu écris {rappen} centimes ainsi${NBSP}: {right}.`,
    'qty.money.convert.lesson.explain': `Les francs à gauche, les centimes à droite. Les centimes ont toujours deux chiffres${NBSP}: 3 francs et 5 centimes, c’est Fr. 3.05.`,

    'qty.money.summary.h-coins': 'Pièces et billets',
    'qty.money.summary.coins': `Pièces${NBSP}: 5, 10, 20 centimes, ½ franc, 1, 2 et 5 francs.`,
    'qty.money.summary.notes': `Billets${NBSP}: 10, 20, 50, 100, 200 et 1000 francs.`,
    'qty.money.summary.h-count': 'Compter l’argent',
    'qty.money.summary.count': `Compte la valeur, pas les pièces. Commence par la plus grande valeur${NBSP}: 10, 15, 17, 18 francs.`,
    'qty.money.summary.h-convert': 'Francs et centimes',
    'qty.money.summary.hundred':
      '1 franc vaut 100 centimes. Les deux chiffres après le point sont les centimes.',
    'qty.money.summary.table':
      'Fr. 3.05, c’est 3 francs et 5 centimes, donc 305 centimes. Le zéro garde la place.',
    'qty.money.summary.h-change': 'Rendre la monnaie',
    'qty.money.summary.change': `Compte du prix jusqu’à l’argent payé${NBSP}: d’abord jusqu’au franc suivant, puis jusqu’à la dizaine suivante, puis jusqu’au bout.`,
    'qty.money.summary.word.coin': 'pièce',
    'qty.money.summary.meaning.coin': 'De l’argent en métal, de 5 centimes à 5 francs.',
    'qty.money.summary.word.note': 'billet',
    'qty.money.summary.meaning.note': 'De l’argent en papier, à partir de 10 francs.',
    'qty.money.summary.word.change': 'monnaie',
    'qty.money.summary.meaning.change': 'L’argent qu’on te rend quand tu paies trop.',
    'qty.money.summary.word.count-up': 'compléter',
    'qty.money.summary.meaning.count-up': 'Compter du prix jusqu’à l’argent payé.',

    'qty.money.use.kiosk.who': 'Un enfant au kiosque',
    'qty.money.use.kiosk.said':
      'Il achète un croissant pour Fr. 1.20 et paie avec une pièce de 2 francs. On lui rend 80 centimes.',
    'qty.money.use.flea.who': 'Un élève au marché aux puces de l’école',
    'qty.money.use.flea.said':
      'Il vend un jouet pour Fr. 3.50. L’acheteuse paie avec un billet de 10 francs. Il complète et rend Fr. 6.50.',
    'qty.money.use.pocket.who': 'Un enfant qui économise son argent de poche',
    'qty.money.use.pocket.said':
      'Chaque semaine, il met 5 francs de côté. Un casque de vélo coûte Fr. 49.–. Après 10 semaines, il a 50 francs.',
    'qty.money.use.pocket.weeks': 'Semaines',
    'qty.money.use.pocket.saved': 'Économisé',
    'qty.money.use.till.who': 'Un gestionnaire du commerce de détail CFC à la caisse',
    'qty.money.use.till.said': `Les achats coûtent Fr. 17.35. La cliente paie avec 50 francs. Il compte la monnaie à partir du prix${NBSP}: Fr. 32.65.`,
    'qty.money.use.till.price': 'Prix',
    'qty.money.use.till.back': 'Monnaie sur 50 francs',
    'qty.money.use.bakery.who': 'Une boulangère-pâtissière-confiseuse CFC au magasin du village',
    'qty.money.use.bakery.said': `Une cliente veut deux croissants à Fr. 1.20 et un pain à Fr. 4.80. La boulangère calcule de tête${NBSP}: Fr. 7.20.`,
  },
  'it-CH': {
    'qty.money.fr-rp': '{francs} Fr. {rappen} ct.',
    'qty.money.fr-rp.spoken': `${IT_F} {rappen} centesimi`,
    'qty.money.plus': '{a} + {b}',
    'qty.money.plus.spoken': '{a} più {b}',

    'qty.money.count.prompt': 'Quanti soldi sono?',
    'qty.money.count.step.largest': 'Comincia dal pezzo più grande. Continua a contare: {list}.',
    'qty.money.count.step.largest-rp':
      'Comincia dalla moneta più grande. Continua a contare: {list} centesimi.',
    'qty.money.count.step.total': 'In tutto sono {total}.',
    'qty.money.count.step.francs': 'Prima i franchi: {list}. Sono {total}.',
    'qty.money.count.step.rappen': 'Poi i centesimi: {list}. Sono {total}.',
    'qty.money.count.step.bundle': '100 centesimi sono 1 franco. Quindi {rappen} sono {split}.',
    'qty.money.count.step.together': 'In tutto sono {total}.',
    'qty.money.count.hint.francs-first': 'Conta prima i franchi.',
    'qty.money.count.hint.rappen-then': 'Poi conta i centesimi.',
    'qty.money.count.hint.note-first': 'Conta prima le banconote.',
    'qty.money.count.hint.largest': 'Prendi prima la moneta più grande.',
    'qty.money.count.hint.start': 'Comincia con {largest}. Poi continua a contare.',

    'qty.money.count20.prompt.compare': 'In quale portamonete ci sono più soldi?',
    'qty.money.count20.option.first-purse': 'Nel primo',
    'qty.money.count20.option.second-purse': 'Nel secondo',
    'qty.money.count20.option.same': 'Uguale in tutti e due',
    'qty.money.count20.prompt.lay': 'Quale gruppo fa esattamente {amount}?',
    'qty.money.count20.option.first': 'Il primo',
    'qty.money.count20.option.second': 'Il secondo',
    'qty.money.count20.option.third': 'Il terzo',
    'qty.money.count20.step.purse-first': 'Nel primo portamonete: {list}. Sono {total}.',
    'qty.money.count20.step.purse-second': 'Nel secondo portamonete: {list}. Sono {total}.',
    'qty.money.count20.step.same': 'In tutti e due ci sono gli stessi soldi: {total}.',
    'qty.money.count20.step.more': '{more} è più di {less}.',
    'qty.money.count20.step.set-first': 'Il primo gruppo: {list}. Sono {total}.',
    'qty.money.count20.step.set-second': 'Il secondo gruppo: {list}. Sono {total}.',
    'qty.money.count20.step.set-third': 'Il terzo gruppo: {list}. Sono {total}.',
    'qty.money.count20.step.only-first': 'Solo il primo gruppo fa esattamente {amount}.',
    'qty.money.count20.step.only-second': 'Solo il secondo gruppo fa esattamente {amount}.',
    'qty.money.count20.step.only-third': 'Solo il terzo gruppo fa esattamente {amount}.',
    'qty.money.count20.hint.values': 'Guarda cosa c’è scritto su ogni moneta e banconota.',
    'qty.money.count20.hint.each': 'Conta ogni portamonete. Prendi prima la moneta più grande.',
    'qty.money.count20.hint.each-set': 'Conta ogni gruppo. Quale fa {amount}?',
    'qty.money.count20.feedback.pieces': 'Hai contato {n} pezzi. Conta cosa c’è scritto sopra.',
    'qty.money.count20.feedback.pieces-compare':
      'Più pezzi non sono sempre più soldi. Conta i franchi.',
    'qty.money.count20.feedback.note': 'La banconota vale 10 franchi, non 1 franco.',
    'qty.money.count20.lesson.explain':
      'Conta i soldi dal pezzo più grande: 10, 15, 17, 18. Sono 18 franchi.',

    'qty.money.count100.prompt.frrp': 'Quanti soldi sono? Scrivi franchi e centesimi.',
    'qty.money.count100.prompt.missing': 'Quanto manca ancora fino a {goal}?',
    'qty.money.count100.step.have': 'I soldi nell’immagine: {list}. Sono {total}.',
    'qty.money.count100.step.up': 'Da {have} a {goal} mancano ancora {missing}.',
    'qty.money.count100.hint.have': 'Conta prima i soldi nell’immagine.',
    'qty.money.count100.hint.up': 'Conta da {have} fino a {goal}.',
    'qty.money.count100.feedback.half-franc': 'La moneta con ½ è mezzo franco. Sono 50 centesimi.',
    'qty.money.count100.feedback.rappen-as-francs':
      'I centesimi non sono franchi. Conta franchi e centesimi separatamente.',
    'qty.money.count100.lesson.explain':
      'Metti i soldi in due file: sopra i franchi, sotto i centesimi. Conta prima i franchi, poi i centesimi.',

    'qty.money.change.prompt.one':
      'Una cosa costa {price}. Paghi con {paid}. Quanto ricevi di resto?',
    'qty.money.change.prompt.two':
      'Compri {item1} per {price1} e {item2} per {price2}. Paghi con {paid}. Quanto ricevi di resto?',
    'qty.money.change.prompt.three':
      'Compri {item1} per {price1}, {item2} per {price2} e {item3} per {price3}. Paghi con {paid}. Quanto ricevi di resto?',
    'qty.money.item.gipfeli': 'un cornetto',
    'qty.money.item.apple': 'una mela',
    'qty.money.item.chocolate': 'una barretta di cioccolato',
    'qty.money.item.bus': 'un biglietto del bus',
    'qty.money.item.notebook': 'un quaderno',
    'qty.money.item.pencil': 'una matita colorata',
    'qty.money.item.icecream': 'un gelato',
    'qty.money.item.juice': 'un succo di mela',
    'qty.money.item.comic': 'un fumetto',
    'qty.money.item.book': 'un libro',
    'qty.money.item.cinema': 'un biglietto del cinema',
    'qty.money.item.puzzle': 'un puzzle',
    'qty.money.item.ball': 'un pallone da calcio',
    'qty.money.item.tshirt': 'una maglietta',
    'qty.money.item.helmet': 'un casco da bici',
    'qty.money.item.game': 'un gioco da tavolo',
    'qty.money.change.step.total': 'Prima somma: {sum} = {total}.',
    'qty.money.change.step.jump': '{from} e {jump} fanno {to}.',
    'qty.money.change.step.back': 'Ricevi indietro {jumps}. Sono {back}.',
    'qty.money.change.step.back-one': 'Ricevi indietro {back}.',
    'qty.money.change.hint.total': 'Calcola prima: quanto costa tutto insieme?',
    'qty.money.change.hint.total-then': 'Tutto costa {total}. Conta fino a {paid}.',
    'qty.money.change.hint.count-up': 'Conta da {price} fino a {paid}.',
    'qty.money.change.hint.next-franc': 'Conta prima fino a {next}.',
    'qty.money.change.hint.how-far': 'Quanto manca da {price} a {paid}?',
    'qty.money.change.feedback.rappen-kept':
      'Guarda i centesimi. Fino a {next} mancano ancora {fill}.',
    'qty.money.change.feedback.borrow': 'I centesimi sono giusti. Hai un franco di troppo.',
    'qty.money.change.feedback.added': 'Hai fatto la somma. Ricevi indietro meno di quanto paghi.',
    'qty.money.change.lesson.explain':
      'Paghi Fr. 3.40 con una banconota da 10 franchi. La commessa completa: 60 centesimi fino a Fr. 4.–, poi 6 franchi fino a Fr. 10.–. Ricevi Fr. 6.60 di resto.',
    'qty.money.change.lesson.exchange':
      'Da una banconota non puoi togliere 40 centesimi. Prima cambia un franco in 100 centesimi: 10 franchi sono 9 franchi e 100 centesimi.',
    'qty.money.change.lesson.exchange-take':
      'Togli 3 franchi e 40 centesimi. Restano 6 franchi e 60 centesimi: Fr. 6.60.',

    'qty.money.convert.prompt.to-rp': 'Quanti centesimi sono {amount}?',
    'qty.money.convert.prompt.to-fr': 'Scrivi {amount} in franchi.',
    'qty.money.convert.prompt.same': 'Quale importo vale quanto {amount}?',
    'qty.money.convert.step.hundred': '1 franco ha 100 centesimi.',
    'qty.money.convert.step.split-rp': `In {amount} ci sono ${IT_F} e {rappen} centesimi. Ogni 100 centesimi fanno 1 franco.`,
    'qty.money.convert.step.split-fr': `{amount} sono ${IT_F} e {rappen} centesimi. Dopo il punto ci sono i centesimi.`,
    'qty.money.convert.step.zero':
      'Scrivi {rappen} centesimi con due cifre: {digits}. Lo zero tiene il posto.',
    'qty.money.convert.step.result-fr': 'Quindi {from} sono {to}.',
    'qty.money.convert.step.result-rp':
      '{hundreds} centesimi e {rappen} centesimi fanno {to}. Quindi {from} sono {to}.',
    'qty.money.convert.hint.hundred': '1 franco ha 100 centesimi.',
    'qty.money.convert.hint.no-francs': 'Prima del punto c’è 0. Quindi sono solo centesimi.',
    'qty.money.convert.hint.last-two': 'In {amount} le ultime due cifre sono i centesimi.',
    'qty.money.convert.hint.francs-times': `${IT_F} sono {francs} volte 100 centesimi. Poi aggiungi {rappen} centesimi.`,
    'qty.money.convert.feedback.factor-ten': '1 franco ha 100 centesimi, non 10.',
    'qty.money.convert.feedback.zero-dropped': `{amount} sono ${IT_F} e solo {rappen} centesimi. Lo zero dopo il punto conta.`,
    'qty.money.convert.feedback.one-place':
      'Dopo il punto ci sono sempre due cifre. {rappen} centesimi si scrivono così: {right}.',
    'qty.money.convert.lesson.explain':
      'Franchi a sinistra, centesimi a destra. I centesimi hanno sempre due cifre: 3 franchi e 5 centesimi sono Fr. 3.05.',

    'qty.money.summary.h-coins': 'Monete e banconote',
    'qty.money.summary.coins': 'Monete: 5, 10, 20 centesimi, ½ franco, 1, 2 e 5 franchi.',
    'qty.money.summary.notes': 'Banconote: 10, 20, 50, 100, 200 e 1000 franchi.',
    'qty.money.summary.h-count': 'Contare i soldi',
    'qty.money.summary.count':
      'Conta il valore, non i pezzi. Comincia dal pezzo più grande: 10, 15, 17, 18 franchi.',
    'qty.money.summary.h-convert': 'Franchi e centesimi',
    'qty.money.summary.hundred':
      '1 franco ha 100 centesimi. Le due cifre dopo il punto sono i centesimi.',
    'qty.money.summary.table':
      'Fr. 3.05 sono 3 franchi e 5 centesimi, quindi 305 centesimi. Lo zero tiene il posto.',
    'qty.money.summary.h-change': 'Il resto',
    'qty.money.summary.change':
      'Conta dal prezzo fino ai soldi pagati: prima fino al prossimo franco, poi fino alla prossima decina, poi fino alla fine.',
    'qty.money.summary.word.coin': 'moneta',
    'qty.money.summary.meaning.coin': 'Soldi di metallo, da 5 centesimi a 5 franchi.',
    'qty.money.summary.word.note': 'banconota',
    'qty.money.summary.meaning.note': 'Soldi di carta, da 10 franchi in su.',
    'qty.money.summary.word.change': 'resto',
    'qty.money.summary.meaning.change': 'I soldi che ricevi indietro quando paghi troppo.',
    'qty.money.summary.word.count-up': 'completare',
    'qty.money.summary.meaning.count-up': 'Contare dal prezzo fino ai soldi pagati.',

    'qty.money.use.kiosk.who': 'Un bambino al chiosco',
    'qty.money.use.kiosk.said':
      'Compra un cornetto per Fr. 1.20 e paga con una moneta da 2 franchi. Riceve 80 centesimi di resto.',
    'qty.money.use.flea.who': 'Un allievo al mercatino delle pulci della scuola',
    'qty.money.use.flea.said':
      'Vende un giocattolo per Fr. 3.50. La compratrice paga con una banconota da 10 franchi. Lui completa e dà Fr. 6.50 di resto.',
    'qty.money.use.pocket.who': 'Un bambino che risparmia la paghetta',
    'qty.money.use.pocket.said':
      'Ogni settimana mette da parte 5 franchi. Un casco da bici costa Fr. 49.–. Dopo 10 settimane ha 50 franchi.',
    'qty.money.use.pocket.weeks': 'Settimane',
    'qty.money.use.pocket.saved': 'Risparmiato',
    'qty.money.use.till.who': 'Un impiegato del commercio al dettaglio AFC alla cassa',
    'qty.money.use.till.said':
      'La spesa costa Fr. 17.35. La cliente paga con 50 franchi. Lui conta il resto partendo dal prezzo: Fr. 32.65.',
    'qty.money.use.till.price': 'Prezzo',
    'qty.money.use.till.back': 'Resto da 50 franchi',
    'qty.money.use.bakery.who': 'Una panettiera-pasticciera AFC nel negozio del villaggio',
    'qty.money.use.bakery.said':
      'Una cliente vuole due cornetti a Fr. 1.20 e un pane a Fr. 4.80. La panettiera calcola a mente: Fr. 7.20.',
  },
  en: {
    'qty.money.fr-rp': '{francs} Fr. {rappen} Rp.',
    'qty.money.fr-rp.spoken': '{francs, plural, one {# franc} other {# francs}} {rappen} rappen',
    'qty.money.plus': '{a} + {b}',
    'qty.money.plus.spoken': '{a} plus {b}',

    'qty.money.count.prompt': 'How much money is this?',
    'qty.money.count.step.largest': 'Start with the largest piece. Count on: {list}.',
    'qty.money.count.step.largest-rp': 'Start with the largest coin. Count on: {list} rappen.',
    'qty.money.count.step.total': 'Together that is {total}.',
    'qty.money.count.step.francs': 'First the francs: {list}. That is {total}.',
    'qty.money.count.step.rappen': 'Then the rappen: {list}. That is {total}.',
    'qty.money.count.step.bundle': '100 rappen make 1 franc. So {rappen} is {split}.',
    'qty.money.count.step.together': 'Together that is {total}.',
    'qty.money.count.hint.francs-first': 'Count the francs first.',
    'qty.money.count.hint.rappen-then': 'Then count the rappen.',
    'qty.money.count.hint.note-first': 'Count the notes first.',
    'qty.money.count.hint.largest': 'Take the largest coin first.',
    'qty.money.count.hint.start': 'Start with {largest}. Then count on.',

    'qty.money.count20.prompt.compare': 'Which purse holds more money?',
    'qty.money.count20.option.first-purse': 'The first',
    'qty.money.count20.option.second-purse': 'The second',
    'qty.money.count20.option.same': 'Both the same',
    'qty.money.count20.prompt.lay': 'Which money is exactly {amount}?',
    'qty.money.count20.option.first': 'The first',
    'qty.money.count20.option.second': 'The second',
    'qty.money.count20.option.third': 'The third',
    'qty.money.count20.step.purse-first': 'In the first purse: {list}. That is {total}.',
    'qty.money.count20.step.purse-second': 'In the second purse: {list}. That is {total}.',
    'qty.money.count20.step.same': 'Both purses hold the same: {total}.',
    'qty.money.count20.step.more': '{more} is more than {less}.',
    'qty.money.count20.step.set-first': 'The first money: {list}. That is {total}.',
    'qty.money.count20.step.set-second': 'The second money: {list}. That is {total}.',
    'qty.money.count20.step.set-third': 'The third money: {list}. That is {total}.',
    'qty.money.count20.step.only-first': 'Only the first money is exactly {amount}.',
    'qty.money.count20.step.only-second': 'Only the second money is exactly {amount}.',
    'qty.money.count20.step.only-third': 'Only the third money is exactly {amount}.',
    'qty.money.count20.hint.values': 'Look at what each coin and note says.',
    'qty.money.count20.hint.each': 'Count each purse. Take the largest coin first.',
    'qty.money.count20.hint.each-set': 'Count each set of money. Which one makes {amount}?',
    'qty.money.count20.feedback.pieces': 'You counted {n} pieces. Count what is written on them.',
    'qty.money.count20.feedback.pieces-compare':
      'More pieces are not always more money. Count the francs.',
    'qty.money.count20.feedback.note': 'The note is worth 10 francs, not 1 franc.',
    'qty.money.count20.lesson.explain':
      'Count money from the largest piece: 10, 15, 17, 18. That is 18 francs.',

    'qty.money.count100.prompt.frrp': 'How much money is this? Write francs and rappen.',
    'qty.money.count100.prompt.missing': 'How much is still missing to {goal}?',
    'qty.money.count100.step.have': 'The money in the picture: {list}. That is {total}.',
    'qty.money.count100.step.up': 'From {have} to {goal}, {missing} is missing.',
    'qty.money.count100.hint.have': 'First count the money in the picture.',
    'qty.money.count100.hint.up': 'Count on from {have} to {goal}.',
    'qty.money.count100.feedback.half-franc': 'The coin with ½ is half a franc. That is 50 rappen.',
    'qty.money.count100.feedback.rappen-as-francs':
      'Rappen are not francs. Count francs and rappen apart.',
    'qty.money.count100.lesson.explain':
      'Lay the money in two rows: francs at the top, rappen below. Count the francs first, then the rappen.',

    'qty.money.change.prompt.one':
      'Something costs {price}. You pay with {paid}. How much change do you get?',
    'qty.money.change.prompt.two':
      'You buy {item1} for {price1} and {item2} for {price2}. You pay with {paid}. How much change do you get?',
    'qty.money.change.prompt.three':
      'You buy {item1} for {price1}, {item2} for {price2} and {item3} for {price3}. You pay with {paid}. How much change do you get?',
    'qty.money.item.gipfeli': 'a croissant',
    'qty.money.item.apple': 'an apple',
    'qty.money.item.chocolate': 'a chocolate bar',
    'qty.money.item.bus': 'a bus ticket',
    'qty.money.item.notebook': 'an exercise book',
    'qty.money.item.pencil': 'a coloured pencil',
    'qty.money.item.icecream': 'an ice cream',
    'qty.money.item.juice': 'an apple juice',
    'qty.money.item.comic': 'a comic',
    'qty.money.item.book': 'a book',
    'qty.money.item.cinema': 'a cinema ticket',
    'qty.money.item.puzzle': 'a puzzle',
    'qty.money.item.ball': 'a football',
    'qty.money.item.tshirt': 'a T-shirt',
    'qty.money.item.helmet': 'a bike helmet',
    'qty.money.item.game': 'a board game',
    'qty.money.change.step.total': 'First add: {sum} = {total}.',
    'qty.money.change.step.jump': '{from} and {jump} make {to}.',
    'qty.money.change.step.back': 'You get {jumps} back. That is {back}.',
    'qty.money.change.step.back-one': 'You get {back} back.',
    'qty.money.change.hint.total': 'First work out: what does it all cost?',
    'qty.money.change.hint.total-then': 'It all costs {total}. Count up to {paid}.',
    'qty.money.change.hint.count-up': 'Count up from {price} to {paid}.',
    'qty.money.change.hint.next-franc': 'First count up to {next}.',
    'qty.money.change.hint.how-far': 'What is missing from {price} to {paid}?',
    'qty.money.change.feedback.rappen-kept': 'Look at the rappen. {fill} are missing to {next}.',
    'qty.money.change.feedback.borrow': 'The rappen are right. You have one franc too many.',
    'qty.money.change.feedback.added': 'You added. You get back less than you pay.',
    'qty.money.change.lesson.explain':
      'You pay Fr. 3.40 with a 10-franc note. The shop assistant counts up: 60 rappen to Fr. 4.–, then 6 francs to Fr. 10.–. You get Fr. 6.60 back.',
    'qty.money.change.lesson.exchange':
      'You cannot take 40 rappen away from a note. First change one franc into 100 rappen: 10 francs are 9 francs and 100 rappen.',
    'qty.money.change.lesson.exchange-take':
      'Take away 3 francs and 40 rappen. 6 francs and 60 rappen are left: Fr. 6.60.',

    'qty.money.convert.prompt.to-rp': 'How many rappen is {amount}?',
    'qty.money.convert.prompt.to-fr': 'Write {amount} in francs.',
    'qty.money.convert.prompt.same': 'Which amount is the same as {amount}?',
    'qty.money.convert.step.hundred': '1 franc has 100 rappen.',
    'qty.money.convert.step.split-rp':
      '{amount} is {francs} francs and {rappen} rappen. Every 100 rappen make 1 franc.',
    'qty.money.convert.step.split-fr':
      '{amount} is {francs} francs and {rappen} rappen. The rappen stand after the point.',
    'qty.money.convert.step.zero':
      'You write {rappen} rappen with two digits: {digits}. The zero holds the place.',
    'qty.money.convert.step.result-fr': 'So {from} is {to}.',
    'qty.money.convert.step.result-rp':
      '{hundreds} rappen and {rappen} rappen make {to}. So {from} is {to}.',
    'qty.money.convert.hint.hundred': '1 franc has 100 rappen.',
    'qty.money.convert.hint.no-francs': 'There is a 0 before the point. So it is only rappen.',
    'qty.money.convert.hint.last-two': 'In {amount}, the last two digits are the rappen.',
    'qty.money.convert.hint.francs-times':
      '{francs} francs are {francs} times 100 rappen. Then add {rappen} rappen.',
    'qty.money.convert.feedback.factor-ten': '1 franc has 100 rappen, not 10.',
    'qty.money.convert.feedback.zero-dropped':
      '{amount} is {francs} francs and only {rappen} rappen. The zero after the point counts.',
    'qty.money.convert.feedback.one-place':
      'There are always two digits after the point. You write {rappen} rappen like this: {right}.',
    'qty.money.convert.lesson.explain':
      'Francs on the left, rappen on the right. The rappen always have two digits: 3 francs and 5 rappen are Fr. 3.05.',

    'qty.money.summary.h-coins': 'Coins and notes',
    'qty.money.summary.coins': 'Coins: 5, 10, 20 rappen, ½ franc, 1, 2 and 5 francs.',
    'qty.money.summary.notes': 'Notes: 10, 20, 50, 100, 200 and 1000 francs.',
    'qty.money.summary.h-count': 'Counting money',
    'qty.money.summary.count':
      'Count the value, not the pieces. Start with the largest piece: 10, 15, 17, 18 francs.',
    'qty.money.summary.h-convert': 'Francs and rappen',
    'qty.money.summary.hundred':
      '1 franc has 100 rappen. The two digits after the point are the rappen.',
    'qty.money.summary.table':
      'Fr. 3.05 is 3 francs and 5 rappen, so 305 rappen. The zero holds the place.',
    'qty.money.summary.h-change': 'Change',
    'qty.money.summary.change':
      'Count up from the price to the money paid: first to the next franc, then to the next ten, then to the end.',
    'qty.money.summary.word.coin': 'coin',
    'qty.money.summary.meaning.coin': 'Money made of metal, from 5 rappen to 5 francs.',
    'qty.money.summary.word.note': 'note',
    'qty.money.summary.meaning.note': 'Money made of paper, from 10 francs up.',
    'qty.money.summary.word.change': 'change',
    'qty.money.summary.meaning.change': 'The money you get back when you pay too much.',
    'qty.money.summary.word.count-up': 'to count up',
    'qty.money.summary.meaning.count-up': 'Counting from the price up to the money paid.',

    'qty.money.use.kiosk.who': 'A child at the kiosk',
    'qty.money.use.kiosk.said':
      'She buys a croissant for Fr. 1.20 and pays with a 2-franc coin. She gets 80 rappen back.',
    'qty.money.use.flea.who': 'A pupil at the school flea market',
    'qty.money.use.flea.said':
      'He sells a toy for Fr. 3.50. The buyer pays with a 10-franc note. He counts up and gives back Fr. 6.50.',
    'qty.money.use.pocket.who': 'A child saving pocket money',
    'qty.money.use.pocket.said':
      'He puts 5 francs aside every week. A bike helmet costs Fr. 49.–. After 10 weeks he has 50 francs.',
    'qty.money.use.pocket.weeks': 'Weeks',
    'qty.money.use.pocket.saved': 'Saved',
    'qty.money.use.till.who': 'A retail specialist (EFZ) at the till',
    'qty.money.use.till.said':
      'The shopping costs Fr. 17.35. The customer pays with 50 francs. He counts the change up from the price: Fr. 32.65.',
    'qty.money.use.till.price': 'Price',
    'qty.money.use.till.back': 'Change from 50 francs',
    'qty.money.use.bakery.who': 'A baker-confectioner (EFZ) in a village shop',
    'qty.money.use.bakery.said':
      'A customer wants two croissants at Fr. 1.20 and a loaf for Fr. 4.80. The baker works it out in her head: Fr. 7.20.',
  },
  rm: {
    'qty.money.fr-rp': '{francs} Fr. {rappen} rp.',
    'qty.money.fr-rp.spoken': `${RM_F} {rappen} raps`,
    'qty.money.plus': '{a} + {b}',
    'qty.money.plus.spoken': '{a} plus {b}',

    'qty.money.count.prompt': 'Quants daners èn quai?',
    'qty.money.count.step.largest': 'Cumenza cun il toc il pli grond. Dumbra vinavant: {list}.',
    'qty.money.count.step.largest-rp':
      'Cumenza cun la munaida la pli gronda. Dumbra vinavant: {list} raps.',
    'qty.money.count.step.total': 'Ensemen èn quai {total}.',
    'qty.money.count.step.francs': 'L’emprim ils francs: {list}. Quai èn {total}.',
    'qty.money.count.step.rappen': 'Lura ils raps: {list}. Quai èn {total}.',
    'qty.money.count.step.bundle': '100 raps èn 1 franc. {rappen} èn pia {split}.',
    'qty.money.count.step.together': 'Ensemen èn quai {total}.',
    'qty.money.count.hint.francs-first': 'Dumbra l’emprim ils francs.',
    'qty.money.count.hint.rappen-then': 'Dumbra lura ils raps.',
    'qty.money.count.hint.note-first': 'Dumbra l’emprim las bancnotas.',
    'qty.money.count.hint.largest': 'Prenda l’emprim la munaida la pli gronda.',
    'qty.money.count.hint.start': 'Cumenza cun {largest}. Dumbra lura vinavant.',

    'qty.money.count20.prompt.compare': 'En tge bursa hai dapli daners?',
    'qty.money.count20.option.first-purse': 'En l’emprima',
    'qty.money.count20.option.second-purse': 'En la segunda',
    'qty.money.count20.option.same': 'En omaduas tuttina blers',
    'qty.money.count20.prompt.lay': 'Tge gruppa fa exact {amount}?',
    'qty.money.count20.option.first': 'L’emprima',
    'qty.money.count20.option.second': 'La segunda',
    'qty.money.count20.option.third': 'La terza',
    'qty.money.count20.step.purse-first': 'En l’emprima bursa: {list}. Quai èn {total}.',
    'qty.money.count20.step.purse-second': 'En la segunda bursa: {list}. Quai èn {total}.',
    'qty.money.count20.step.same': 'En omaduas hai tuttina blers daners: {total}.',
    'qty.money.count20.step.more': '{more} è dapli che {less}.',
    'qty.money.count20.step.set-first': 'L’emprima gruppa: {list}. Quai èn {total}.',
    'qty.money.count20.step.set-second': 'La segunda gruppa: {list}. Quai èn {total}.',
    'qty.money.count20.step.set-third': 'La terza gruppa: {list}. Quai èn {total}.',
    'qty.money.count20.step.only-first': 'Mo l’emprima gruppa fa exact {amount}.',
    'qty.money.count20.step.only-second': 'Mo la segunda gruppa fa exact {amount}.',
    'qty.money.count20.step.only-third': 'Mo la terza gruppa fa exact {amount}.',
    'qty.money.count20.hint.values': 'Guarda tge che stat sin mintga munaida e bancnota.',
    'qty.money.count20.hint.each': 'Dumbra mintga bursa. Prenda l’emprim la munaida la pli gronda.',
    'qty.money.count20.hint.each-set': 'Dumbra mintga gruppa. Tge gruppa fa {amount}?',
    'qty.money.count20.feedback.pieces':
      'Ti has dumbrà {n} tocs. Dumbra tge che stat sin ils tocs.',
    'qty.money.count20.feedback.pieces-compare':
      'Dapli tocs n’èn betg adina dapli daners. Dumbra ils francs.',
    'qty.money.count20.feedback.note': 'La bancnota vala 10 francs, betg 1 franc.',
    'qty.money.count20.lesson.explain':
      'Dumbra daners a partir dal toc il pli grond: 10, 15, 17, 18. Quai èn 18 francs.',

    'qty.money.count100.prompt.frrp': 'Quants daners èn quai? Scriva francs e raps.',
    'qty.money.count100.prompt.missing': 'Quant manca anc fin {goal}?',
    'qty.money.count100.step.have': 'Ils daners en il maletg: {list}. Quai èn {total}.',
    'qty.money.count100.step.up': 'Da {have} fin {goal} mancan anc {missing}.',
    'qty.money.count100.hint.have': 'Dumbra l’emprim ils daners en il maletg.',
    'qty.money.count100.hint.up': 'Dumbra da {have} vinavant fin {goal}.',
    'qty.money.count100.feedback.half-franc': 'La munaida cun ½ è in mez franc. Quai èn 50 raps.',
    'qty.money.count100.feedback.rappen-as-francs':
      'Raps n’èn betg francs. Dumbra francs e raps separadamain.',
    'qty.money.count100.lesson.explain':
      'Metta ils daners en duas retschas: sura ils francs, sut ils raps. Dumbra l’emprim ils francs, lura ils raps.',

    'qty.money.change.prompt.one':
      'Insatge custa {price}. Ti pajas cun {paid}. Quants daners survegns ti enavos?',
    'qty.money.change.prompt.two':
      'Ti cumpras {item1} per {price1} ed {item2} per {price2}. Ti pajas cun {paid}. Quants daners survegns ti enavos?',
    'qty.money.change.prompt.three':
      'Ti cumpras {item1} per {price1}, {item2} per {price2} ed {item3} per {price3}. Ti pajas cun {paid}. Quants daners survegns ti enavos?',
    'qty.money.item.gipfeli': 'in gipfel',
    'qty.money.item.apple': 'in mail',
    'qty.money.item.chocolate': 'in stanghet da tschigulatta',
    'qty.money.item.bus': 'in bigliet da bus',
    'qty.money.item.notebook': 'in carnet',
    'qty.money.item.pencil': 'in rispli colurà',
    'qty.money.item.icecream': 'ina glatscha',
    'qty.money.item.juice': 'in suc da mail',
    'qty.money.item.comic': 'in cudesch da comics',
    'qty.money.item.book': 'in cudesch',
    'qty.money.item.cinema': 'in bigliet da kino',
    'qty.money.item.puzzle': 'in puzzle',
    'qty.money.item.ball': 'ina balla da ballape',
    'qty.money.item.tshirt': 'in T-shirt',
    'qty.money.item.helmet': 'in helm da velo',
    'qty.money.item.game': 'in gieu da maisa',
    'qty.money.change.step.total': 'L’emprim far la summa: {sum} = {total}.',
    'qty.money.change.step.jump': '{from} e {jump} dat {to}.',
    'qty.money.change.step.back': 'Ti survegns enavos {jumps}. Quai èn {back}.',
    'qty.money.change.step.back-one': 'Ti survegns enavos {back}.',
    'qty.money.change.hint.total': 'Quinta l’emprim: Quant custa tut ensemen?',
    'qty.money.change.hint.total-then': 'Tut custa {total}. Dumbra vinavant fin {paid}.',
    'qty.money.change.hint.count-up': 'Dumbra da {price} vinavant fin {paid}.',
    'qty.money.change.hint.next-franc': 'Dumbra l’emprim fin {next}.',
    'qty.money.change.hint.how-far': 'Quant manca da {price} fin {paid}?',
    'qty.money.change.feedback.rappen-kept': 'Guarda ils raps. Fin {next} mancan anc {fill}.',
    'qty.money.change.feedback.borrow': 'Ils raps èn endretg. Ti has in franc memia bler.',
    'qty.money.change.feedback.added':
      'Ti has fatg la summa. Ti survegns enavos main che ti pajas.',
    'qty.money.change.lesson.explain':
      'Ti pajas Fr. 3.40 cun ina bancnota da 10 francs. La vendidra cumpletta: 60 raps fin Fr. 4.–, lura 6 francs fin Fr. 10.–. Ti survegns enavos Fr. 6.60.',
    'qty.money.change.lesson.exchange':
      'Dad ina bancnota na pos ti betg prender davent 40 raps. Mida l’emprim in franc en 100 raps: 10 francs èn 9 francs e 100 raps.',
    'qty.money.change.lesson.exchange-take':
      'Prenda davent 3 francs e 40 raps. I restan 6 francs e 60 raps: Fr. 6.60.',

    'qty.money.convert.prompt.to-rp': 'Quants raps èn {amount}?',
    'qty.money.convert.prompt.to-fr': 'Scriva {amount} en francs.',
    'qty.money.convert.prompt.same': 'Tge import è tuttina bler sco {amount}?',
    'qty.money.convert.step.hundred': '1 franc ha 100 raps.',
    'qty.money.convert.step.split-rp': `En {amount} èn ${RM_F} e {rappen} raps. Mintga 100 raps èn 1 franc.`,
    'qty.money.convert.step.split-fr': `{amount} èn ${RM_F} e {rappen} raps. Suenter il punct stattan ils raps.`,
    'qty.money.convert.step.zero':
      '{rappen} raps scrivas ti cun duas cifras: {digits}. La nulla tegna la plazza.',
    'qty.money.convert.step.result-fr': 'Pia èn {from} tuttina sco {to}.',
    'qty.money.convert.step.result-rp':
      '{hundreds} raps e {rappen} raps èn {to}. Pia èn {from} tuttina sco {to}.',
    'qty.money.convert.hint.hundred': '1 franc ha 100 raps.',
    'qty.money.convert.hint.no-francs': 'Avant il punct stat 0. I èn pia mo raps.',
    'qty.money.convert.hint.last-two': 'Tar {amount} èn las davosas duas cifras ils raps.',
    'qty.money.convert.hint.francs-times': `${RM_F} èn {francs} giadas 100 raps. Latiers vegnan {rappen} raps.`,
    'qty.money.convert.feedback.factor-ten': '1 franc ha 100 raps, betg 10.',
    'qty.money.convert.feedback.zero-dropped': `{amount} èn ${RM_F} e mo {rappen} raps. La nulla suenter il punct quinta.`,
    'qty.money.convert.feedback.one-place':
      'Suenter il punct stattan adina duas cifras. {rappen} raps scrivas ti uschia: {right}.',
    'qty.money.convert.lesson.explain':
      'Francs a sanestra, raps a dretga. Ils raps han adina duas cifras: 3 francs e 5 raps èn Fr. 3.05.',

    'qty.money.summary.h-coins': 'Munaidas e bancnotas',
    'qty.money.summary.coins': 'Munaidas: 5, 10, 20 raps, ½ franc, 1, 2 e 5 francs.',
    'qty.money.summary.notes': 'Bancnotas: 10, 20, 50, 100, 200 e 1000 francs.',
    'qty.money.summary.h-count': 'Dumbrar daners',
    'qty.money.summary.count':
      'Dumbra la valur, betg ils tocs. Cumenza cun il toc il pli grond: 10, 15, 17, 18 francs.',
    'qty.money.summary.h-convert': 'Francs e raps',
    'qty.money.summary.hundred':
      '1 franc ha 100 raps. Las duas cifras suenter il punct èn ils raps.',
    'qty.money.summary.table':
      'Fr. 3.05 èn 3 francs e 5 raps, pia 305 raps. La nulla tegna la plazza.',
    'qty.money.summary.h-change': 'Daners returnads',
    'qty.money.summary.change':
      'Dumbra dal pretsch vinavant fin als daners pajads: l’emprim fin al proxim franc, lura fin al proxim diesch, lura fin a la fin.',
    'qty.money.summary.word.coin': 'munaida',
    'qty.money.summary.meaning.coin': 'Daners da metal, da 5 raps fin 5 francs.',
    'qty.money.summary.word.note': 'bancnota',
    'qty.money.summary.meaning.note': 'Daners da palpiri, a partir da 10 francs.',
    'qty.money.summary.word.change': 'daners returnads',
    'qty.money.summary.meaning.change':
      'Ils daners che ti survegns enavos, sche ti pajas memia bler.',
    'qty.money.summary.word.count-up': 'cumplettar',
    'qty.money.summary.meaning.count-up': 'Dumbrar dal pretsch vinavant fin als daners pajads.',

    'qty.money.use.kiosk.who': 'In uffant al kiosc',
    'qty.money.use.kiosk.said':
      'El cumpra in gipfel per Fr. 1.20 e paja cun ina munaida da 2 francs. El survegn enavos 80 raps.',
    'qty.money.use.flea.who': 'In scolar al martgà da pulschs da la scola',
    'qty.money.use.flea.said':
      'El venda in gieu per Fr. 3.50. La cumpradra paja cun ina bancnota da 10 francs. El cumpletta e dat enavos Fr. 6.50.',
    'qty.money.use.pocket.who': 'In uffant che spargna daners da giaglioffa',
    'qty.money.use.pocket.said':
      'Mintga emna metta el 5 francs da la vart. In helm da velo custa Fr. 49.–. Suenter 10 emnas ha el 50 francs.',
    'qty.money.use.pocket.weeks': 'Emnas',
    'qty.money.use.pocket.saved': 'Spargnà',
    'qty.money.use.till.who': 'In specialist da commerzi en detagl AFQ a la cassa',
    'qty.money.use.till.said':
      'La cumpra custa Fr. 17.35. La clienta paja cun 50 francs. El dumbra ils daners returnads a partir dal pretsch: Fr. 32.65.',
    'qty.money.use.till.price': 'Pretsch',
    'qty.money.use.till.back': 'Daners returnads da 50 francs',
    'qty.money.use.bakery.who': 'Ina pasternera-confiseura AFQ en la butia dal vitg',
    'qty.money.use.bakery.said':
      'Ina clienta vul dus gipfels per Fr. 1.20 ed in paun per Fr. 4.80. La pasternera quinta en il chau: Fr. 7.20.',
  },
}
