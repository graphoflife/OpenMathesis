import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { decCompareGenerator } from './compare.ts'
import { decAddSubGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { placeMessages } from './messages-place.ts'
import { placeValueGenerator } from './place.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [placeValueGenerator, decCompareGenerator, decAddSubGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(placeMessages, messages, pageMessages),
}
