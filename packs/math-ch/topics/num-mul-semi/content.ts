import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { lessons } from './lessons.ts'
import { pageMessages } from './messages-pages.ts'
import { skillMessages } from './messages-skills.ts'
import { mul1Generator } from './one-digit.ts'
import { placeGenerator } from './place.ts'
import { summary } from './summary.ts'
import { mul2Generator } from './two-digit.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [placeGenerator, mul1Generator, mul2Generator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(skillMessages, pageMessages),
}
