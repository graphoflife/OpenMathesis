import type { TopicContent } from '../../src/lib.ts'
import { intMixedGenerator, intMulDivGenerator, ratOpsGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [intMulDivGenerator, intMixedGenerator, ratOpsGenerator],
  lessons,
  summary,
  uses,
  messages,
}
