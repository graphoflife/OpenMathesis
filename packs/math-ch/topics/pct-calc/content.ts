import type { TopicContent } from '../../src/lib.ts'
import {
  pctBaseGenerator,
  pctChangeGenerator,
  pctInterestGenerator,
  pctOfGenerator,
  pctRateGenerator,
} from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [
    pctOfGenerator,
    pctRateGenerator,
    pctBaseGenerator,
    pctChangeGenerator,
    pctInterestGenerator,
  ],
  lessons,
  summary,
  uses,
  messages,
}
