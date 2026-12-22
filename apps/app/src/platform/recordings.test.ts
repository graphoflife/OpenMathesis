import { afterEach, describe, expect, it, vi } from 'vitest'
import type { RecordingIndex } from '@openmathesis/pack-sdk'
import { createRecordings, voiceFiles, type Recordings } from './recordings.ts'
import { createWebSpeech } from './speech.ts'

const INDEX: RecordingIndex = {
  lang: 'nl-NL',
  voice: 'test',
  license: 'CC0-1.0',
  joins: [],
  phrases: ['het huis'],
  bytes: [4],
  parts: [0],
}
const FILES = voiceFiles({
  '../packs/nl-de/voice/nl-NL/part-000.mp3': '/p0.mp3',
  '../packs/nl-de/voice/nl-NL/index.json': '/index.json',
})

afterEach(() => vi.unstubAllGlobals())

describe('recordings', () => {
  it('knows the files of each language', () => {
    expect(FILES.get('nl-NL')).toEqual({ index: '/index.json', parts: ['/p0.mp3'] })
  })

  it('finds phrases once the index is loaded', async () => {
    const recordings = createRecordings(FILES, () => Promise.resolve(Response.json(INDEX)))
    expect(recordings.usable('nl-NL')).toBe(true)
    expect(recordings.usable('de-CH')).toBe(false)
    expect(recordings.find('Het huis', 'nl-NL')).toBeUndefined()
    await recordings.prepare('nl-NL')
    expect(recordings.find('Het huis', 'nl-NL')).toEqual([{ part: 0, start: 0, end: 4 }])
  })

  it('is not usable after a failed load, and tries again next time', async () => {
    let online = false
    const recordings = createRecordings(FILES, () =>
      online ? Promise.resolve(Response.json(INDEX)) : Promise.reject(new Error('offline')),
    )
    const heard = vi.fn()
    recordings.subscribe(heard)
    await recordings.prepare('nl-NL')
    expect(recordings.usable('nl-NL')).toBe(false)
    expect(heard).toHaveBeenCalledOnce()
    online = true
    await recordings.prepare('nl-NL')
    expect(recordings.usable('nl-NL')).toBe(true)
  })
})

describe('speech with recordings', () => {
  const recordings = (play: Recordings['play']): Recordings => ({
    exist: (lang) => lang === 'nl-NL',
    usable: (lang) => lang === 'nl-NL',
    prepare: () => Promise.resolve(),
    find: (text) => (text === 'het huis' ? [{ part: 0, start: 0, end: 4 }] : undefined),
    play,
    subscribe: () => () => {},
  })

  it('needs no voice on the device for a recorded phrase', async () => {
    const play = vi.fn(() => Promise.resolve(true))
    const speech = createWebSpeech(undefined, recordings(play))
    expect(speech.canSpeak('nl-NL')).toBe(true)
    expect(speech.canSay('Was heisst ⟦nl-NL|het huis⟧?', 'de-CH')).toBe(true)
    expect(speech.canSay('⟦nl-NL|Ik … kaas.⟧', 'de-CH')).toBe(false)
    await speech.speak('Was heisst ⟦nl-NL|het huis⟧?', 'de-CH')
    expect(play).toHaveBeenCalledOnce()
  })

  it('falls back to the device voice when a recording cannot be played', async () => {
    const spoken: string[] = []
    vi.stubGlobal(
      'SpeechSynthesisUtterance',
      class {
        onend: (() => void) | null = null
        readonly text: string
        constructor(text: string) {
          this.text = text
        }
      },
    )
    const synth = {
      addEventListener: () => {},
      getVoices: () => [{ lang: 'nl-NL', localService: true }],
      speak: (u: SpeechSynthesisUtterance) => {
        spoken.push(u.text)
        u.onend?.({} as SpeechSynthesisEvent)
      },
    } as unknown as SpeechSynthesis
    const speech = createWebSpeech(
      synth,
      recordings(() => Promise.resolve(false)),
    )
    await speech.speak('⟦nl-NL|het huis⟧', 'de-CH')
    expect(spoken).toEqual(['het huis'])
  })

  it('stops between parts', async () => {
    const speech = createWebSpeech(
      undefined,
      recordings((_clips, _lang, signal) => {
        speech.stop()
        return Promise.resolve(signal.aborted)
      }),
    )
    await expect(
      speech.speak('⟦nl-NL|het huis⟧ ⟦nl-NL|het huis⟧', 'de-CH'),
    ).resolves.toBeUndefined()
  })
})
