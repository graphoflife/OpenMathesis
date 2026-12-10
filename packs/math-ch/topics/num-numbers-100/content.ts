import { compare100Generator } from './compare100.ts'
import { lessons } from './lessons.ts'
import { messages as orderMessages } from './messages-order.ts'
import { messages as placeMessages } from './messages-place.ts'
import { messages as topicMessages } from './messages-topic.ts'
import { order100Generator } from './order100.ts'
import { place100Generator } from './place100.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [place100Generator, order100Generator, compare100Generator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(placeMessages, orderMessages, topicMessages),
}
