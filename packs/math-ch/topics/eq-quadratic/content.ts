import type { TopicContent } from '../../src/lib.ts'
import { factoredGenerator } from './factored.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pureGenerator } from './pure.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [pureGenerator, factoredGenerator],
  lessons,
  summary,
  uses,
  messages,
}
