import { div2Generator, divGenerator } from './div.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { mulGenerator } from './mul.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [mulGenerator, divGenerator, div2Generator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, pageMessages),
}
