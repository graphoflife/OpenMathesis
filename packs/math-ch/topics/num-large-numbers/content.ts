import { addsubGenerator } from './addsub.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { orderGenerator } from './order.ts'
import { place6Generator, place9Generator } from './place.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [place6Generator, orderGenerator, addsubGenerator, place9Generator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, pageMessages),
}
