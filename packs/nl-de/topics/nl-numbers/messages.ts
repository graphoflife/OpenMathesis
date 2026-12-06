/**
 * Messages of nl.numbers, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const A = 'nl.numbers.to20'
const B = 'nl.numbers.to1000'
const S = 'nl.numbers.summary'
const U = 'nl.numbers.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Numbers to 20
    [`${A}.prompt.read`]: 'Welche Zahl ist {word}?',
    [`${A}.prompt.write`]: 'Schreib die Zahl {n} auf Niederländisch.',
    [`${A}.hint.read-teen`]:
      'Das Wort endet auf {tien}, das ist «zehn». Es ist also eine Zahl von 13 bis 19.',
    [`${A}.hint.parts`]: 'Zerleg das Wort: {unit} und {tien}.',
    [`${A}.hint.read-aloud`]:
      'Sprich das Wort laut. Die meisten Zahlen bis zehn klingen ähnlich wie im Deutschen.',
    [`${A}.hint.german`]: '{word} ist mit «{german}» verwandt.',
    [`${A}.hint.write-teen`]:
      'Wie «-zehn» im Deutschen: Die Zahlen von 13 bis 19 enden auf {tien}.',
    [`${A}.hint.write-german`]:
      'Denk an «{german}». Das niederländische Wort ist verwandt, aber anders geschrieben.',
    [`${A}.hint.stem`]: 'Achtung, der Anfang ist {stem}, nicht {not}.',
    [`${A}.hint.double-t`]: '{acht} und {tien} zusammen: Beide «t» bleiben.',
    [`${A}.hint.start`]: 'Das Wort beginnt mit «{first}» und hat {letters} Buchstaben.',
    [`${A}.hint.first-part`]: 'Der erste Teil ist die {u}: {unit}.',
    [`${A}.feedback.stem-vier`]: 'Fast. Bei 14 ist der Anfang {veer}, nicht {vier}: {word}.',
    [`${A}.feedback.stem-drie`]: 'Fast. Bei 13 ist der Anfang {der}, nicht {drie}: {word}.',
    [`${A}.feedback.single-t`]: 'Fast. {acht} und {tien} ergeben zwei «t»: {word}.',
    [`${A}.feedback.german-form`]:
      'Das ist die deutsche Zahl. Wie heisst sie auf Niederländisch? Sie ist verwandt, aber anders.',
    [`${A}.feedback.neighbour`]:
      'Das ist die Nachbarzahl. Zähl noch einmal: Welche Zahl kommt genau hier?',
    [`${A}.step.german`]: '«{german}» heisst auf Niederländisch {word}.',
    [`${A}.step.teen`]:
      'Von 13 bis 19 wie im Deutschen: der Einer und dann {tien} (zehn): {unit} + {tien} = {word}.',
    [`${A}.step.trap13`]:
      'Bei 13 ändert sich der Anfang: nicht {unit}, sondern {der}, wie bei {dertig} (30).',
    [`${A}.step.trap14`]:
      'Bei 14 ändert sich der Anfang: nicht {unit}, sondern {veer}, wie bei {veertig} (40).',
    [`${A}.step.trap18`]: '{acht} + {tien}: Beide «t» bleiben stehen, also zwei «t».',
    [`${A}.step.een`]:
      'Die Zahl 1 schreibt man {een} oder mit Akzenten {een2}, damit man sie vom Artikel {een} (ein) unterscheidet.',
    [`${A}.step.answer`]: '{n} heisst {word}.',
    [`${A}.lesson.explain`]:
      'Die niederländischen Zahlen sind mit den deutschen verwandt. {cognates} kennst du schon fast. Neu sind {new}.',
    [`${A}.lesson.teens`]:
      'Von 13 bis 19 hängt man {tien} an, wie «-zehn»: {examples}. Achtung bei {traps}.',
    [`${A}.lesson.practice`]: 'Jetzt du: Welche Zahl ist das?',

    // Numbers to 1000
    [`${B}.prompt.read`]: 'Welche Zahl ist {word}?',
    [`${B}.prompt.write`]: 'Schreib die Zahl {n} auf Niederländisch.',
    [`${B}.prompt.frame`]: 'Schreib die Zahl {n} auf Niederländisch in den Satz.',
    [`${B}.hint.read-order`]:
      'Wie im Deutschen kommt zuerst der Einer, dann {en} (und), dann der Zehner.',
    [`${B}.hint.read-parts`]: 'Der Einer ist {unit}, der Zehner {tens}.',
    [`${B}.hint.round`]: 'Runde Hunderter und Tausender sind ein einziges Wort.',
    [`${B}.hint.honderd`]: 'Wie «hundert»: {honderd}, ohne {een} davor.',
    [`${B}.hint.duizend`]: 'Wie «tausend»: {duizend}, ohne {een} davor.',
    [`${B}.hint.hundreds`]:
      'Zuerst die Hunderter mit {honderd}, dann direkt der Rest, alles in einem Wort.',
    [`${B}.hint.tig`]: 'Die Zehner enden auf {tig}, wie «-zig» im Deutschen.',
    [`${B}.hint.unit-first`]: 'Wie «einundzwanzig»: zuerst der Einer, dann {en}, dann der Zehner.',
    [`${B}.hint.stems`]: 'Drei Zehner haben einen eigenen Anfang: {stems}.',
    [`${B}.hint.diaeresis`]: 'Nach {twee} und {drie} schreibt man {link} mit Trema.',
    [`${B}.hint.one-word`]: 'Zahlen schreibt man zusammen, ohne Leerzeichen.',
    [`${B}.feedback.stem-tens`]: 'Fast. Diese Zehner haben einen eigenen Anfang: {stems}.',
    [`${B}.feedback.order-reversed`]:
      'Die Reihenfolge stimmt nicht. Wie im Deutschen: zuerst der Einer, dann {en}, dann der Zehner.',
    [`${B}.feedback.missing-en`]: 'Es fehlt {en} (und) zwischen dem Einer und dem Zehner.',
    [`${B}.feedback.split-word`]:
      'Die Teile stimmen. Schreib die Zahl als ein Wort, ohne Leerzeichen.',
    [`${B}.feedback.hundred-and`]:
      'Nach {honderd} steht kein {en}. Man schreibt alles direkt zusammen.',
    [`${B}.feedback.eenduizend`]: 'Wie «tausend»: einfach {duizend}, ohne {een}.',
    [`${B}.feedback.digit-swap`]:
      'Die Ziffern sind vertauscht. Im Wort kommt der Einer zuerst, in der Zahl steht er hinten.',
    [`${B}.step.duizend`]: '1000 heisst {word}, wie «tausend», ohne {een} davor.',
    [`${B}.step.hundreds`]: '{h} heisst {head}.',
    [`${B}.step.stem`]: 'Der Zehner heisst {tens} (nicht {wrong}).',
    [`${B}.step.unit-first`]:
      'Zuerst der Einer, dann {link}, dann der Zehner: {unit} + {link} + {tens} = {rest}.',
    [`${B}.step.diaeresis`]:
      'Nach {twee} und {drie} bekommt {en} ein Trema: {link}. So liest man die Vokale getrennt.',
    [`${B}.step.together`]: 'Hunderter und Rest schreibt man zusammen, ohne {en} dazwischen.',
    [`${B}.step.answer`]: '{n} heisst {word}.',
    [`${B}.lesson.explain`]:
      'Ab 21 wie im Deutschen: zuerst der Einer, dann {en}, dann der Zehner, alles in einem Wort: {example}.',
    [`${B}.lesson.tens`]:
      'Die Zehner enden auf {tig}. Drei haben einen eigenen Anfang: {stems}. Nach {twee} und {drie} schreibt man {link}: {example}.',
    [`${B}.lesson.hundreds`]:
      'Hunderter: {honderd}, {tweehonderd}. Der Rest kommt direkt dahinter, ohne {en}: {example}. 1000 ist {duizend}.',
    [`${B}.lesson.practice`]: 'Jetzt du: Schreib die Zahl als Wort.',

    // Summary
    [`${S}.h-to20`]: 'Zahlen bis 20',
    [`${S}.to20`]:
      'Viele Zahlen sind mit dem Deutschen verwandt ({cognates}). Neu sind {new}. 13 bis 19 enden auf {tien}.',
    [`${S}.traps`]: 'Achtung: {traps}.',
    [`${S}.een`]:
      'Die Zahl 1 schreibt man {een}, mit Akzenten {een2}, wenn man sie vom Artikel {een} unterscheiden will.',
    [`${S}.h-to1000`]: 'Zahlen bis 1000',
    [`${S}.unit-first`]: 'Einer + {en} + Zehner, in einem Wort, wie «einundzwanzig»: {example}.',
    [`${S}.tens`]: 'Zehner: {tens}. Eigener Anfang bei {stems}.',
    [`${S}.diaeresis`]: 'Nach {twee} und {drie} steht {link}: {example}.',
    [`${S}.hundreds`]:
      'Hunderter ohne {en} dazwischen: {example}. 1000 heisst {duizend}, ohne {een}.',
    [`${S}.h-words`]: 'Wörter',
    [`${S}.w-getal`]: 'die Zahl',
    [`${S}.w-cijfer`]: 'die Ziffer',
    [`${S}.w-hoeveel`]: 'wie viele',
    [`${S}.w-tellen`]: 'zählen',
    [`${S}.w-euro`]: 'der Euro',

    // Uses
    [`${U}.market.who`]: 'Auf dem Markt in den Niederlanden',
    [`${U}.market.said`]:
      'An einem Marktstand sagt die Verkäuferin den Preis: {price} Wer die Zahlen versteht, kann bezahlen, ohne auf die Kasse zu schauen.',
    [`${U}.shop.who`]: 'Detailhandelsfachfrau EFZ',
    [`${U}.shop.said`]:
      'Eine Kundin aus den Niederlanden bezahlt an der Kasse. Die Verkäuferin nennt den Preis und das Rückgeld auf Niederländisch: {price}',
    [`${U}.address.who`]: 'Im Alltag',
    [`${U}.address.said`]:
      'Wer sich anmeldet, nennt sein Alter und seine Hausnummer: {age} Zahlen braucht man auch für Uhrzeiten und Daten.',
  },
}
