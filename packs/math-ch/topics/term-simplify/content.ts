import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { evaluateGenerator } from './evaluate.ts'
import { collectGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { evaluateMessages } from './messages-evaluate.ts'
import { mulMessages } from './messages-mul.ts'
import { topicMessages } from './messages-topic.ts'
import { writeMessages } from './messages-write.ts'
import { mulGenerator } from './mul.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { writeGenerator } from './write.ts'

export const content: TopicContent = {
  generators: [writeGenerator, evaluateGenerator, collectGenerator, mulGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, writeMessages, evaluateMessages, mulMessages, topicMessages),
}
