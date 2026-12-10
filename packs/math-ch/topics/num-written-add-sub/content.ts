import { addGenerator } from './add.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { subGenerator } from './sub.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [addGenerator, subGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, pageMessages),
}
