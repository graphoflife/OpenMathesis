import { lessons } from './lessons.ts'
import { lessonMessages } from './messages-lessons.ts'
import { operativeMessages } from './messages-operative.ts'
import { sequenceMessages } from './messages-sequence.ts'
import { summaryMessages } from './messages-summary.ts'
import { triangleMessages } from './messages-triangles.ts'
import { wallMessages } from './messages-walls.ts'
import { operativeGenerator } from './operative.ts'
import { sequenceGenerator } from './sequence.ts'
import { summary } from './summary.ts'
import { trianglesGenerator } from './triangles.ts'
import { uses } from './uses.ts'
import { wallsGenerator } from './walls.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

/** In curriculum order (theory.md section 2). */
export const content: TopicContent = {
  generators: [wallsGenerator, sequenceGenerator, trianglesGenerator, operativeGenerator],
  lessons,
  summary,
  uses,
  messages: mergeMessages(
    wallMessages,
    sequenceMessages,
    triangleMessages,
    operativeMessages,
    lessonMessages,
    summaryMessages,
  ),
}
