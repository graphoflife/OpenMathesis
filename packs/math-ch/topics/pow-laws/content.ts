import { powLawsGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { messagesPages } from './messages-pages.ts'
import { powNegativeGenerator } from './negative.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [powLawsGenerator, powNegativeGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, messagesPages),
}
