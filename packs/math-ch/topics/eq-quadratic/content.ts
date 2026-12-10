import { factoredGenerator } from './factored.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pureGenerator } from './pure.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [pureGenerator, factoredGenerator],
  lessons,
  summary,
  uses,
  messages,
}
