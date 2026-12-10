import { add100CrossGenerator } from './add-cross.ts'
import { sub100CrossGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { crossMessages } from './messages-cross.ts'
import { tensMessages } from './messages-tens.ts'
import { topicMessages } from './messages-topic.ts'
import { missing100Generator } from './missing100.ts'
import { add100NoCrossGenerator, sub100NoCrossGenerator } from './nocross.ts'
import { summary } from './summary.ts'
import { tens100Generator } from './tens.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [
    tens100Generator,
    add100NoCrossGenerator,
    sub100NoCrossGenerator,
    add100CrossGenerator,
    sub100CrossGenerator,
    missing100Generator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, tensMessages, crossMessages, topicMessages),
}
