import { divisibilityGenerator } from './divisibility.ts'
import { divisorsGenerator } from './divisors.ts'
import { primeFactorsGenerator } from './factors.ts'
import { gcdGenerator, lcmGenerator } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { pageMessages } from './messages-pages.ts'
import { skillMessages } from './messages-skills.ts'
import { multiplesGenerator } from './multiples.ts'
import { primesGenerator } from './primes.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'
import { mergeMessages } from '@openmathesis/pack-sdk'
import type { TopicContent } from '@openmathesis/pack-sdk'

export const content: TopicContent = {
  generators: [
    multiplesGenerator,
    divisorsGenerator,
    divisibilityGenerator,
    primesGenerator,
    gcdGenerator,
    lcmGenerator,
    primeFactorsGenerator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, skillMessages, pageMessages),
}
