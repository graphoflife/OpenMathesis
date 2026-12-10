import { bracketsGenerator } from './brackets.ts'
import { fractionsGenerator } from './fractions.ts'
import { linearGenerator, onestepGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { tryGenerator } from './try.ts'
import { uses } from './uses.ts'
import { wordGenerator } from './word.ts'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [
    tryGenerator,
    onestepGenerator,
    linearGenerator,
    bracketsGenerator,
    wordGenerator,
    fractionsGenerator,
  ],
  lessons,
  summary,
  uses,
  messages,
}
