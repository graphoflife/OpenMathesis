import type { TopicContent } from '../../src/lib.ts'
import {
  mixedGenerator,
  numberLineGenerator,
  ofQuantityGenerator,
  partsGenerator,
} from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [partsGenerator, ofQuantityGenerator, numberLineGenerator, mixedGenerator],
  lessons,
  summary,
  uses,
  messages,
}
