/**
 * Short sounds synthesized with WebAudio (PLAN.md 5: no sound files): the
 * scan station's confirmation, and the notes of a sound set (phase 7:
 * packs/themes-default sounds.ts, or a theme pack's own, checked by the
 * validator). Nothing plays unless the student turned sound on.
 */
import { type ThemeNote } from '@openmathesis/pack-sdk/theme'

export type Tone = 'ok' | 'again'

export interface SoundPort {
  play: (tone: Tone) => void
  /** Plays checked notes (frequency, start, length, wave, loudness). */
  notes: (notes: readonly ThemeNote[]) => void
}

/** The loudest a note may be: quiet enough for a classroom. */
const MAX_GAIN = 0.18

let context: AudioContext | undefined

/** The app's one audio context, resumed: call it first in the handler of a tap (iOS). */
export function audio(): AudioContext | undefined {
  const Ctor = globalThis.AudioContext as typeof AudioContext | undefined
  if (!Ctor) return undefined
  context ??= new Ctor()
  void context.resume().catch(() => undefined)
  return context
}

function playNotes(list: readonly ThemeNote[]): void {
  const ctx = audio()
  if (!ctx) return
  for (const note of list) {
    const start = ctx.currentTime + note.at
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = note.wave ?? 'sine'
    osc.frequency.value = note.f
    const peak = Math.max(0.0002, MAX_GAIN * (note.gain ?? 1))
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + note.d)
    osc.connect(gain).connect(ctx.destination)
    osc.start(start)
    osc.stop(start + note.d + 0.01)
  }
}

export const webSound: SoundPort = {
  play(tone) {
    const notes = tone === 'ok' ? [880, 1320] : [440]
    playNotes(notes.map((f, i) => ({ f, at: i * 0.09, d: 0.14 })))
  },
  notes: playNotes,
}
