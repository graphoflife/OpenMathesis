import type { TopicContent } from '../../src/lib.ts'
import {
  addLikeGenerator,
  addSubMixedGenerator,
  addUnlikeGenerator,
  subLikeGenerator,
  subUnlikeGenerator,
} from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [
    addLikeGenerator,
    subLikeGenerator,
    addUnlikeGenerator,
    subUnlikeGenerator,
    addSubMixedGenerator,
  ],
  lessons,
  summary,
  uses,
  messages,
}
