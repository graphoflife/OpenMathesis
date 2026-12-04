import type { TopicContent } from '../../src/lib.ts'
import { gcdGenerator, lcmGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [gcdGenerator, lcmGenerator],
  lessons,
  messages,
}
