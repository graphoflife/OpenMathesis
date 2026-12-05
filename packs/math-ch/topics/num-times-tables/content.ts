import { mergeMessages, type TopicContent } from '../../src/lib.ts'
import { divFactsGenerator } from './division.ts'
import { coreGenerator, factsGenerator } from './generators.ts'
import { divIdeaGenerator, mulIdeaGenerator } from './idea.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { factMessages } from './messages-facts.ts'
import { ideaMessages } from './messages-idea.ts'
import { pageMessages } from './messages-pages.ts'
import { summary } from './summary.ts'
import { tensGenerator } from './tens.ts'
import { uses } from './uses.ts'

export const content: TopicContent = {
  generators: [
    mulIdeaGenerator,
    coreGenerator,
    factsGenerator,
    divIdeaGenerator,
    divFactsGenerator,
    tensGenerator,
  ],
  lessons,
  summary,
  uses,
  messages: mergeMessages(messages, ideaMessages, factMessages, pageMessages),
}
