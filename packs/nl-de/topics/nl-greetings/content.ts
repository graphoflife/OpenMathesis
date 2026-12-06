import type { TopicContent } from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'
import { generators } from './generators.ts'
import { messages } from './messages.ts'

export const content: TopicContent = { generators, lessons: [], deck: DECK, messages }
