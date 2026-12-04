import type { TopicContent } from '../../src/lib.ts'
import { linearGenerator, onestepGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [onestepGenerator, linearGenerator],
  lessons,
  messages,
}
