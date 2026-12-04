import type { TopicContent } from '../../src/lib.ts'
import { coreGenerator, factsGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [coreGenerator, factsGenerator],
  lessons,
  messages,
}
