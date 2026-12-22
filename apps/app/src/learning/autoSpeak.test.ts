import { describe, expect, it } from 'vitest'
import { foreignWords, resetHeard, takeNewWords } from './autoSpeak.ts'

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
})
