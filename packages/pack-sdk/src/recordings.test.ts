import { describe, expect, it } from 'vitest'
import { phraseKey, recordingLookup } from './recordings.ts'

const find = recordingLookup({
  lang: 'nl-NL',
  voice: 'test',
  license: 'CC0-1.0',
  joins: ['is erg'],
  phrases: ['een dikke jas', 'het huis', 'is erg oud', 'waar?'],
  bytes: [100, 50, 70, 30],
  parts: [0, 2],
})

describe('recorded phrases', () => {
  it('ignores case, spacing, the apostrophe’s form and the final full stop', () => {
    expect(phraseKey(' ’s  Avonds eten we. ')).toBe("'s avonds eten we")
    expect(phraseKey('Waar?')).toBe('waar?')
  })

  it('finds a clip in its part', () => {
    expect(find('Het huis.')).toEqual([{ part: 0, start: 100, end: 150 }])
    expect(find('Waar?')).toEqual([{ part: 1, start: 70, end: 100 }])
  })

  it('puts a phrase together from two halves only at a known joint', () => {
    expect(find('Een dikke jas is erg oud')).toEqual([
      { part: 0, start: 0, end: 100 },
      { part: 1, start: 0, end: 70 },
    ])
    expect(find('Een dikke jas is erg duur')).toBeUndefined()
    expect(find('het huis waar?')).toBeUndefined()
  })
})
