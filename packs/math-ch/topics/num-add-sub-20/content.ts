import { addSub10Generator } from './addsub10.ts'
import { doubles20Generator, halves20Generator } from './doubles.ts'
import { add20CrossGenerator, bonds10Generator } from './generators.ts'
import { lessons } from './lessons.ts'
import { addSub10Messages } from './messages-addsub10.ts'
import { doublesMessages } from './messages-doubles.ts'
import { missingMessages } from './messages-missing.ts'
import { noCrossMessages } from './messages-nocross.ts'
import { summaryMessages } from './messages-summary.ts'
import { messages } from './messages.ts'
import { missing20Generator } from './missing20.ts'
import { add20NoCrossGenerator, sub20NoCrossGenerator } from './nocross.ts'
import { sub20CrossGenerator } from './sub20-cross.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

/** In teaching order (theory.md section 3). */
export const content: TopicContent = {
  generators: [
    addSub10Generator,
    bonds10Generator,
    doubles20Generator,
    add20NoCrossGenerator,
    sub20NoCrossGenerator,
    halves20Generator,
    add20CrossGenerator,
    sub20CrossGenerator,
    missing20Generator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(
    messages,
    addSub10Messages,
    doublesMessages,
    noCrossMessages,
    missingMessages,
    summaryMessages,
  ),
}
