import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { divGenerator } from './div.ts'
import { divWholeGenerator } from './div-whole.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { mulGenerator } from './mul.ts'
import { mulWholeGenerator } from './mul-whole.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [mulWholeGenerator, divWholeGenerator, mulGenerator, divGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, pageMessages),
}
