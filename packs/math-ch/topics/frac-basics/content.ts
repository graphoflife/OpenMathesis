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
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [partsGenerator, ofQuantityGenerator, numberLineGenerator, mixedGenerator],
  lessons,
  summary,
  uses,
  messages,
}
