import type { TopicContent } from '../../src/lib.ts'
import { expandGenerator, reduceGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [expandGenerator, reduceGenerator],
  lessons,
  messages,
}
