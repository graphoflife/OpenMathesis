import { compare20Generator, count20Generator, order20Generator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [count20Generator, order20Generator, compare20Generator],
  lessons,
  summary,
  uses,
  messages,
}
