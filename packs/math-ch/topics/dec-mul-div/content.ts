import { decDivGenerator } from './div.ts'
import { divWholeGenerator } from './div-whole.ts'
import { lessons } from './lessons.ts'
import { divMessages } from './messages-div.ts'
import { divWholeMessages } from './messages-div-whole.ts'
import { mulMessages } from './messages-mul.ts'
import { mulWholeMessages } from './messages-mul-whole.ts'
import { pageMessages } from './messages-pages.ts'
import { pow10Messages } from './messages-pow10.ts'
import { sharedMessages } from './messages-shared.ts'
import { decMulGenerator } from './mul.ts'
import { mulWholeGenerator } from './mul-whole.ts'
import { pow10Generator } from './pow10.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [
    pow10Generator,
    mulWholeGenerator,
    divWholeGenerator,
    decMulGenerator,
    decDivGenerator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(
    sharedMessages,
    pow10Messages,
    mulWholeMessages,
    divWholeMessages,
    mulMessages,
    divMessages,
    pageMessages,
  ),
}
