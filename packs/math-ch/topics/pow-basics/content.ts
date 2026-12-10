import { powEvalGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { messagesPages } from './messages-pages.ts'
import { messagesTen } from './messages-ten.ts'
import { summary } from './summary.ts'
import { powTenGenerator } from './ten.ts'
import { powSciGenerator } from './sci.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [powEvalGenerator, powTenGenerator, powSciGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, messagesTen, messagesPages),
}
