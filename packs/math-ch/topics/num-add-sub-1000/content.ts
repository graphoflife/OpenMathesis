import type { TopicContent } from '../../src/lib.ts'
import { add1000SemiGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [add1000SemiGenerator],
  lessons,
  messages,
}
