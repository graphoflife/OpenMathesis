import type { TopicContent } from '../../src/lib.ts'
import { compareGenerator, expandGenerator, reduceGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [expandGenerator, reduceGenerator, compareGenerator],
  lessons,
  summary,
  uses,
  messages,
}
