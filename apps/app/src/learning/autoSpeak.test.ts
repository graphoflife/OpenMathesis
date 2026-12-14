import { describe, expect, it } from 'vitest'
import { answerWords, foreignWords, resetHeard, takeNewWords } from './autoSpeak.ts'

describe('auto-play of new target-language words', () => {
  it('speaks a word only the first time in a session', () => {
    resetHeard()
    expect(takeNewWords('Welches Bild ist «⟦nl-NL|het huis⟧»?')).toBe('⟦nl-NL|het huis⟧')
    expect(takeNewWords('Welches Bild ist «⟦nl-NL|Het huis⟧»?')).toBe('')
    expect(takeNewWords('⟦nl-NL|het huis⟧ und ⟦nl-NL|de kat⟧')).toBe('⟦nl-NL|de kat⟧')
    resetHeard()
    expect(takeNewWords('⟦nl-NL|het huis⟧')).toBe('⟦nl-NL|het huis⟧')
  })

  it('has nothing to say for a text without marked words', () => {
    expect(takeNewWords('Wie heisst der Hund?')).toBe('')
    expect(foreignWords('Wie heisst der Hund?')).toBe('')
  })

  it('finds the answer words of text, tiles and choice problems', () => {
    expect(
      answerWords({
        answer: { kind: 'text', accept: ['de hond'] },
        prompt: { text: '', spoken: '', input: { kind: 'text', lang: 'nl-NL' } },
      }),
    ).toBe('⟦nl-NL|de hond⟧')
    expect(
      answerWords({
        answer: { kind: 'tiles', tiles: ['Ik', 'heet', 'Anna'], accept: [['Ik', 'heet', 'Anna']] },
        prompt: { text: '', spoken: '', input: { kind: 'tiles', tiles: [], lang: 'nl-NL' } },
      }),
    ).toBe('⟦nl-NL|Ik heet Anna⟧')
    expect(
      answerWords({
        answer: { kind: 'choice', count: 2, correct: 1 },
        prompt: {
          text: '',
          spoken: '',
          input: { kind: 'choice', options: ['⟦nl-NL|de kat⟧', '⟦nl-NL|de hond⟧'] },
        },
      }),
    ).toBe('⟦nl-NL|de hond⟧')
  })

  it('fills the gap of the prompt, so the whole phrase is heard', () => {
    const choice = (text: string) =>
      answerWords({
        answer: { kind: 'choice', count: 2, correct: 0 },
        prompt: {
          text,
          spoken: '',
          input: { kind: 'choice', options: ['⟦nl-NL|de⟧', '⟦nl-NL|het⟧'] },
        },
      })
    expect(choice('⟦nl-NL|de⟧ oder ⟦nl-NL|het⟧? «___ ⟦nl-NL|school⟧» (die Schule)')).toBe(
      '⟦nl-NL|de school⟧',
    )
    expect(
      answerWords({
        answer: { kind: 'text', accept: ['loop'] },
        prompt: {
          text: 'Ergänze: ⟦nl-NL|Ik ___ naar huis.⟧',
          spoken: 'Ergänze den Satz.',
          input: { kind: 'text', lang: 'nl-NL' },
        },
      }),
    ).toBe('⟦nl-NL|Ik loop naar huis.⟧')
    expect(choice('Was passt?')).toBe('⟦nl-NL|de⟧')
    expect(
      answerWords({
        answer: { kind: 'choice', count: 2, correct: 0 },
        prompt: { text: '', spoken: '', input: { kind: 'choice', options: ['Kuh', 'Schaf'] } },
      }),
    ).toBe('')
  })
})
