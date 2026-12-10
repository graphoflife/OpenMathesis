import { lessons } from './lessons.ts'
import { lessonMessages } from './messages-lessons.ts'
import { orderMessages } from './messages-order.ts'
import { placeMessages } from './messages-place.ts'
import { summaryMessages } from './messages-summary.ts'
import { order1000Generator } from './order.ts'
import { place1000Generator } from './place.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

/** In teaching order (theory.md section 3). */
export const content: TopicContent = {
  generators: [place1000Generator, order1000Generator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(placeMessages, orderMessages, lessonMessages, summaryMessages),
}
