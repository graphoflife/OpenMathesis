import { decCompareGenerator } from './compare.ts'
import { decAddSubGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { placeMessages } from './messages-place.ts'
import { placeValueGenerator } from './place.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [placeValueGenerator, decCompareGenerator, decAddSubGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(placeMessages, messages, pageMessages),
}
