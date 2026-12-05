import type { TopicContent } from '@openmathesis/pack-sdk'
import { generators } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = { generators, lessons, summary, uses, messages }
