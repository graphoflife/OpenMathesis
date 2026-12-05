/**
 * Short tones synthesized with WebAudio (PLAN.md 5: no sound files). For now
 * only the scan station's confirmation; the reward and sound sets of phase 7
 * build on this port.
 */
export type Tone = 'ok' | 'again'

export interface SoundPort {
  play: (tone: Tone) => void
}

let context: AudioContext | undefined

export const webSound: SoundPort = {
  play(tone) {
    const Ctor = globalThis.AudioContext as typeof AudioContext | undefined
    if (!Ctor) return
    context ??= new Ctor()
    const ctx = context
    void ctx.resume().catch(() => undefined)
    const notes = tone === 'ok' ? [880, 1320] : [440]
    notes.forEach((frequency, i) => {
      const start = ctx.currentTime + i * 0.09
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = frequency
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.15)
    })
  },
}
