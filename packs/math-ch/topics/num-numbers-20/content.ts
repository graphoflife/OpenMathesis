import type { TopicContent } from '../../src/lib.ts'
import { compare20Generator, count20Generator, order20Generator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [count20Generator, order20Generator, compare20Generator],
  lessons,
  summary,
  uses,
  messages,
}
