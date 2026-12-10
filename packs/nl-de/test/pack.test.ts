import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { checkAnswer } from '@openmathesis/core'
import { checkLatex, loadTheoryNotes, validatePack } from '@openmathesis/pack-cli'
import { generateInstance, packToolkit, problemOf, type CardItemData } from '@openmathesis/pack-sdk'
import { nlPack } from '../src/index.ts'

const dir = fileURLToPath(new URL('..', import.meta.url))
const gen = (id: string) => nlPack.generators.find((g) => g.id === id)!

describe('nl pack', () => {
  // CI also runs `omp validate` with 500 seeds; this is the quick check while working.
  it('passes omp validate in German (fewer seeds than CI)', { timeout: 180_000 }, () => {
    const report = validatePack(nlPack, {
      seeds: 50,
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: true },
    })
    const errors = report.issues.filter((i) => i.level === 'error')
    expect(errors.map((e) => `${e.where}: ${e.message}`)).toEqual([])
    expect(report.counts).toMatchObject({ decks: 12, cards: 298, generators: 107 })
  })

  it('asks every card of the deck, with the Dutch names marked for the voice', () => {
    const cards = gen('nl.greetings.cards.cards')
    const asked = new Set<string>()
    for (let s = 0; s < 100; s++)
      asked.add((generateInstance(cards, 0, String(s)).data as CardItemData).card)
    expect(asked.size).toBe(8)
    const t = packToolkit(nlPack, 'de-CH')
    const problem = problemOf(cards, generateInstance(cards, 1, '3'), t)
    expect(problem.prompt.text).toMatch(/^Welches Bild ist «⟦nl-NL\|(de|het) [a-z]+⟧»\?$/)
  })

  it('shows its German texts in every app language', () => {
    const words = gen('nl.greetings.words.translate')
    const instance = generateInstance(words, 0, '1')
    const fr = problemOf(words, instance, packToolkit(nlPack, 'fr-CH'))
    expect(fr.prompt.text).toMatch(/^Wie heisst «.+» auf Niederländisch\?/)
  })

  it('checks a typed word: article near miss, German word, typo', () => {
    const words = gen('nl.greetings.words.translate')
    const t = packToolkit(nlPack, 'de-CH')
    const problem = problemOf(
      words,
      { generator: words.id, level: 1, seed: 'x', data: { word: 'fiets' } },
      t,
    )
    const check = (text: string) =>
      checkAnswer(problem.answer, { kind: 'text', text }, problem.bugs)
    expect(check('De fiets.')).toEqual({ verdict: 'correct' })
    expect(check('fiets')).toMatchObject({ verdict: 'bug', tag: 'nl.greetings.words.article' })
    expect(check('het fiets')).toMatchObject({ verdict: 'bug', tag: 'nl.greetings.words.article' })
    expect(check('das Velo')).toEqual({ verdict: 'bug', tag: 'nl.greetings.words.german-word' })
    expect(check('de fietz')).toMatchObject({ verdict: 'wrongForm', issue: 'typo' })
  })

  it('builds sentences from tiles with a German distractor', () => {
    const sentences = gen('nl.greetings.sentences.build')
    const instance = generateInstance(sentences, 2, '5')
    const problem = problemOf(sentences, instance, packToolkit(nlPack, 'de-CH'))
    expect(problem.prompt.input.kind).toBe('tiles')
    expect(problem.bugs[0]?.tag).toBe('nl.greetings.sentences.german-word')
  })
})
