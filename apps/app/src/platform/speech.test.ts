import { describe, expect, it, vi } from 'vitest'
import { createWebSpeech, pickVoice } from './speech.ts'

const voice = (lang: string, localService = true) => ({ lang, localService })

describe('pickVoice', () => {
  const voices = [
    voice('en-US'),
    voice('de-DE'),
    voice('de-CH', false),
    voice('fr-FR'),
    voice('it-IT'),
  ]

  it('prefers the Swiss voice, then the language', () => {
    expect(pickVoice([...voices, voice('de-CH')], 'de-CH')).toBe(5)
    expect(pickVoice(voices, 'de-CH')).toBe(1)
    expect(pickVoice(voices, 'fr-CH')).toBe(3)
    expect(pickVoice(voices, 'it-CH')).toBe(4)
    expect(pickVoice(voices, 'en')).toBe(0)
  })

  it('finds no Romansh voice instead of reading Romansh with another language', () => {
    expect(pickVoice(voices, 'rm')).toBe(-1)
  })

  it('never uses a network voice: it would send the text to a server', () => {
    expect(pickVoice([voice('de-DE', false), voice('de-DE', true)], 'de-CH')).toBe(1)
    expect(pickVoice([voice('de-CH', false)], 'de-CH')).toBe(-1)
  })
})

describe('createWebSpeech', () => {
  it('does nothing without speech synthesis', async () => {
    const speech = createWebSpeech(undefined)
    expect(speech.canSpeak('de-CH')).toBe(false)
    await expect(speech.speak('Hallo', 'de-CH')).resolves.toBeUndefined()
  })

  it('reports voices that arrive later', () => {
    let fire = () => {}
    let voices: ReturnType<typeof voice>[] = []
    const synth = {
      addEventListener: (_: string, listener: () => void) => {
        fire = listener
      },
      getVoices: () => voices,
    } as unknown as SpeechSynthesis
    const speech = createWebSpeech(synth)
    const listener = vi.fn()
    speech.subscribe(listener)
    expect(speech.canSpeak('de-CH')).toBe(false)
    voices = [voice('de-DE')]
    fire()
    expect(listener).toHaveBeenCalledOnce()
    expect(speech.canSpeak('de-CH')).toBe(true)
  })
})

describe('target-language voices', () => {
  const voices = [voice('de-DE'), voice('nl-BE'), voice('nl-NL'), voice('en-GB')]

  it('finds the Netherlands voice first, then any Dutch one', () => {
    expect(pickVoice(voices, 'nl-NL')).toBe(2)
    expect(pickVoice([voice('de-DE'), voice('nl-BE')], 'nl-NL')).toBe(1)
    expect(pickVoice([voice('de-DE')], 'nl-NL')).toBe(-1)
    expect(pickVoice([voice('nl-NL', false)], 'nl-NL')).toBe(-1)
  })

  it('speaks marked words with their own voice and leaves out a language without one', async () => {
    const spoken: { text: string; lang: string }[] = []
    class Utterance {
      voice: unknown
      lang = ''
      rate = 1
      onend: (() => void) | null = null
      onerror: (() => void) | null = null
      readonly text: string
      constructor(text: string) {
        this.text = text
      }
    }
    vi.stubGlobal('SpeechSynthesisUtterance', Utterance)
    let installed = [voice('de-DE'), voice('nl-NL')]
    const synth = {
      addEventListener: () => {},
      getVoices: () => installed,
      speaking: false,
      pending: false,
      cancel: () => {},
      speak: (u: Utterance) => {
        spoken.push({ text: u.text, lang: u.lang })
        u.onend?.()
      },
    } as unknown as SpeechSynthesis
    const speech = createWebSpeech(synth)
    expect(speech.canSpeak('nl-NL')).toBe(true)
    await speech.speak('Wie heisst ⟦nl-NL|het huis⟧ auf Deutsch?', 'de-CH')
    expect(spoken).toEqual([
      { text: 'Wie heisst', lang: 'de-DE' },
      { text: 'het huis', lang: 'nl-NL' },
      { text: 'auf Deutsch?', lang: 'de-DE' },
    ])
    spoken.length = 0
    installed = [voice('de-DE')]
    expect(speech.canSpeak('nl-NL')).toBe(false)
    await speech.speak('⟦nl-NL|het huis⟧', 'nl-NL')
    expect(spoken).toEqual([])
    vi.unstubAllGlobals()
  })
})
