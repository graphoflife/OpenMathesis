import { describe, expect, it } from 'vitest'
import { sentencesOf, youngReaderIssue } from './readability.ts'

describe('young reader check', () => {
  it('counts math as one word and splits sentences', () => {
    expect(sentencesOf('Rechne zuerst $5 + 4$. Dann kommt der Zehner dazu.')).toEqual([
      ['Rechne', 'zuerst', 'M'],
      ['Dann', 'kommt', 'der', 'Zehner', 'dazu.'],
    ])
  })

  it('accepts short hints and flags long sentences and long texts', () => {
    expect(youngReaderIssue('Zähle nur die Sprünge. Die 5 zählt nicht mit.')).toBeUndefined()
    expect(
      youngReaderIssue('Beim Weiterzählen zählst du die Sprünge, nicht die Startzahl, weisst du.'),
    ).toMatch(/sentence of 11 words/)
    expect(
      youngReaderIssue(
        'Lege 5 Plättchen hin. Lege 3 dazu. Zähle alle Plättchen. Wie viele sind es jetzt alle zusammen?',
      ),
    ).toMatch(/17 words/)
  })
})
