import { decRoundGenerator } from './decimal.ts'
import { estimateGenerator } from './estimate.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { roundGenerator, roundLargeGenerator } from './round.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [roundGenerator, roundLargeGenerator, estimateGenerator, decRoundGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, pageMessages),
}
