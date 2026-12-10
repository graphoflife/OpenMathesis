import { bracketsGenerator } from './brackets.ts'
import { lawsGenerator } from './laws.ts'
import { lessons } from './lessons.ts'
import { pageMessages } from './messages-pages.ts'
import { skillMessages } from './messages-skills.ts'
import { orderGenerator } from './order.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [orderGenerator, bracketsGenerator, lawsGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(skillMessages, pageMessages),
}
