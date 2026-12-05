import type { TopicContent } from '../../src/lib.ts'
import { decToFracGenerator, fracToDecGenerator, pctIdeaGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [fracToDecGenerator, decToFracGenerator, pctIdeaGenerator],
  lessons,
  summary,
  uses,
  messages,
}
