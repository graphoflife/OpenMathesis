import type { TopicContent } from '../../src/lib.ts'
import { addLikeGenerator, addUnlikeGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'

export const content: TopicContent = {
  generators: [addLikeGenerator, addUnlikeGenerator],
  lessons,
  messages,
}
