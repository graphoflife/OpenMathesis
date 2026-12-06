/**
 * Messages of nl.greetings, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const W = 'nl.greetings.words'
const S = 'nl.greetings.sentences'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${W}.prompt`]: 'Wie heisst «{german}» auf Niederländisch? Schreib den Artikel dazu.',
    [`${W}.prompt.spoken`]: 'Wie heisst {german} auf Niederländisch? Schreib den Artikel dazu.',
    [`${W}.hint.related`]:
      'Denk an das deutsche Wort: Viele niederländische Wörter sind mit ihm verwandt.',
    [`${W}.hint.article`]: 'Der Artikel ist {article}.',
    [`${W}.feedback.german`]: 'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.step.articles`]:
      'Niederländisch hat zwei Artikel: «de» für die meisten Wörter, «het» für einige andere. Dieses Wort hat {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${S}.prompt`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${S}.prompt.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${S}.feedback.german`]:
      '«{word}» ist ein deutsches Wort. Welches niederländische gehört an seinen Platz?',
    [`${S}.step.note`]: '{note}',
    [`${S}.step.answer`]: '«{german}» heisst {dutch}',
  },
}
