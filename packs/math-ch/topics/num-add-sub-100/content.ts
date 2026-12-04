import type { TopicContent } from '../../src/lib.ts'
import { sub100CrossGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [sub100CrossGenerator],
  lessons,
  messages,
}
