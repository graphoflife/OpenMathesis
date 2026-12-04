import type { TopicContent } from '../../src/lib.ts'
import { add20CrossGenerator, bonds10Generator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [bonds10Generator, add20CrossGenerator],
  lessons,
  messages,
}
