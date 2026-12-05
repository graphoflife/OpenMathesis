import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { semiGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { skillMessages } from './messages-skills.ts'
import { placeGenerator } from './place.ts'
import { remainderGenerator } from './remainder.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [placeGenerator, semiGenerator, remainderGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, skillMessages, pageMessages),
}
