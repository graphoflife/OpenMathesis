import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  answerWords,
  foreignParts,
  generateInstance,
  packToolkit,
  problemOf,
  recordingLookup,
  type RecordingIndex,
} from '@openmathesis/pack-sdk'
import { nlPack } from '../src/index.ts'

const DIR = new URL('../voice/nl-NL/', import.meta.url)
const index = JSON.parse(readFileSync(new URL('index.json', DIR), 'utf8')) as RecordingIndex
const find = recordingLookup(index)
const t = packToolkit(nlPack, 'de-CH')
/** Not recorded on purpose: a phrase with a hole (tools/voice `hasGap`). */
const GAP = /…|_|\(/

describe('the recorded Dutch voice (tools/voice)', () => {
  it('has a part file for every clip, of the length the index gives', () => {
    expect(index.lang).toBe(nlPack.language?.lang)
    expect(index.bytes).toHaveLength(index.phrases.length)
    index.parts.forEach((first, i) => {
      const file = new URL(`part-${String(i).padStart(3, '0')}.mp3`, DIR)
      const size = index.bytes.slice(first, index.parts[i + 1]).reduce((a, b) => a + b, 0)
      expect(statSync(file).size).toBe(size)
    })
    expect(
      existsSync(new URL(`part-${String(index.parts.length).padStart(3, '0')}.mp3`, DIR)),
    ).toBe(false)
  })

  it('covers what the app reads: answers, prompts and picture cards', () => {
    const missing = new Set<string>()
    let checked = 0
    const check = (text: string) => {
      for (const p of foreignParts(text)) {
        if (GAP.test(p.text)) continue
        checked++
        if (!find(p.text)) missing.add(p.text)
      }
    }
    for (const gen of nlPack.generators) {
      for (let level = 0; level < gen.levels.length; level++) {
        for (let i = 0; i < 25; i++) {
          const problem = problemOf(gen, generateInstance(gen, level, `check-${i}`), t)
          check(problem.prompt.spoken)
          check(answerWords(problem))
        }
      }
    }
    // Exercises that build sentences at random may bring a rare one the recording run did not
    // meet. More than a few: the content changed, record again (tools/voice/README.md).
    expect(missing.size / checked, [...missing].slice(0, 20).join(' | ')).toBeLessThan(0.002)
  })
})
