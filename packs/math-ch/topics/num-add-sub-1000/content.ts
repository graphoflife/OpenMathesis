import { add1000SemiGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { mental1000Generator } from './mental.ts'
import { messages } from './messages.ts'
import { extraMessages } from './messages-extra.ts'
import { mentalMessages } from './messages-mental.ts'
import { subMessages } from './messages-sub.ts'
import { sub1000SemiGenerator } from './sub1000.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

/** In curriculum order (theory.md section 3). */
export const content: TopicContent = {
  generators: [mental1000Generator, add1000SemiGenerator, sub1000SemiGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(mentalMessages, messages, subMessages, extraMessages),
}
