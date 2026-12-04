import type { TopicContent } from '../../src/lib.ts'
import { collectGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [collectGenerator],
  lessons,
  messages,
}
