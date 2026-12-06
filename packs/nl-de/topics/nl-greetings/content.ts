import type { TopicContent } from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'
import { generators } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = { generators, lessons, summary, uses, deck: DECK, messages }
