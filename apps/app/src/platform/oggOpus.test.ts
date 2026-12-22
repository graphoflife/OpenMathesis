import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { recordingLookup, type RecordingIndex } from '@openmathesis/pack-sdk'
import { decodeOggOpus, oggPackets } from './oggOpus.ts'

const DIR = join(import.meta.dirname, '../../../../packs/nl-de/voice/nl-NL')

function clip(phrase: string): ArrayBuffer {
  const index = JSON.parse(readFileSync(join(DIR, 'index.json'), 'utf8')) as RecordingIndex
  const { part, start, end } = recordingLookup(index)(phrase)![0]!
  const bytes = readFileSync(join(DIR, `part-${String(part).padStart(3, '0')}.ogg`))
  return Uint8Array.from(bytes.subarray(start, end)).buffer
}

describe('the decoder for browsers without Ogg Opus', () => {
  it('reads the packets of a page, also one longer than a segment', () => {
    const long = new Array<number>(255).fill(7)
    const header = [...'OggS'].map((c) => c.charCodeAt(0)).concat(new Array<number>(22).fill(0))
    const page = Uint8Array.from([...header, 3, 2, 255, 1, 1, 2, ...long, 8])
    expect(oggPackets(page).map((p) => p.length)).toEqual([2, 256])
    expect(() => oggPackets(new Uint8Array(40))).toThrow('no Ogg page')
  })

  it('decodes a recorded word to audible sound of a plausible length', async () => {
    const { samples, sampleRate } = await decodeOggOpus(clip('het huis'))
    const seconds = samples.length / sampleRate
    expect(seconds).toBeGreaterThan(0.4)
    expect(seconds).toBeLessThan(1.6)
    expect(samples.reduce((max, x) => Math.max(max, Math.abs(x)), 0)).toBeGreaterThan(0.2)
  })
})
