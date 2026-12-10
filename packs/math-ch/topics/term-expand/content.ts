import { binomialGenerator } from './binomial.ts'
import { expandGenerator } from './expand.ts'
import { factorBinomialGenerator } from './factor-binomial.ts'
import { factorGenerator } from './factor.ts'
import { formulaGenerator } from './formulas.ts'
import { lessons } from './lessons.ts'
import { binomialMessages } from './messages-binomial.ts'
import { expandMessages } from './messages-expand.ts'
import { topicMessages } from './messages-topic.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [
    expandGenerator,
    factorGenerator,
    binomialGenerator,
    formulaGenerator,
    factorBinomialGenerator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(expandMessages, binomialMessages, topicMessages),
}
