/**
 * Every phrase in a language pack's target language that the app may read aloud: the marked words
 * (`⟦nl-NL|het huis⟧`) of prompts, hints, steps, answers, lessons, summaries, uses and decks.
 * Generators draw at random, so each level is sampled until `PATIENCE` seeds in a row bring nothing
 * new.
 */
import {
  answerWords,
  explainInstance,
  foreignParts,
  generateInstance,
  packToolkit,
  phraseHalves,
  phraseKey,
  problemOf,
  type PackDef,
} from '@openmathesis/pack-sdk'

const PATIENCE = 1500
const MAX_SEEDS = 40_000

/** Calls `see` with every string in a plain value; `spokenOnly`: only the `spoken` fields. */
function strings(value: unknown, spokenOnly: boolean, see: (s: string) => void, key = ''): void {
  if (typeof value === 'string') {
    if (!spokenOnly || key === 'spoken') see(value)
  } else if (Array.isArray(value)) {
    for (const v of value) strings(v, spokenOnly, see, key)
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) strings(v, spokenOnly, see, k)
  }
}

export function packPhrases(pack: PackDef, only?: (generator: string) => boolean) {
  const lang = pack.language?.lang
  if (!lang) throw new Error(`${pack.id} teaches no language`)
  const t = packToolkit(pack, 'de-CH')
  const found = new Set<string>()
  const add = (text: string) => {
    for (const p of foreignParts(text)) if (p.lang === lang) found.add(p.text.trim())
  }
  const stats: { id: string; level: number; seeds: number; fresh: number }[] = []
  for (const gen of pack.generators) {
    if (only && !only(gen.id)) continue
    for (let level = 0; level < gen.levels.length; level++) {
      const before = found.size
      let quiet = 0
      let seeds = 0
      for (; quiet < PATIENCE && seeds < MAX_SEEDS; seeds++) {
        const size = found.size
        const instance = generateInstance(gen, level, `voice-${seeds}`)
        const problem = problemOf(gen, instance, t)
        add(problem.prompt.spoken)
        add(answerWords(problem))
        strings(problem.prompt, true, add)
        strings(gen.hints?.(instance.data, t), true, add)
        strings(explainInstance(gen, instance, t), true, add)
        quiet = found.size === size ? quiet + 1 : 0
      }
      stats.push({ id: gen.id, level, seeds, fresh: found.size - before })
    }
  }
  if (!only) {
    for (const l of pack.lessons) strings(l.cards(t), true, add)
    for (const d of pack.decks ?? []) {
      strings(d, false, add)
      if (d.lang === lang) for (const c of d.cards) strings(c.names, false, (n) => found.add(n))
    }
    for (const s of pack.summaries ?? []) strings(s.blocks(t), true, add)
    for (const u of pack.uses ?? []) strings(u.card(t), true, add)
  }
  return { lang, phrases: [...found].filter(Boolean).sort(), stats }
}

/** Second halves recorded apart: an exercise builds 5000 sentences "een dikke jas | is erg oud". */
export const JOINS = ['is erg']

/**
 * A phrase with a hole ("Ik … kaas.", "Ik (hebben) honger.") is not recorded: the app reads the
 * completed sentence after the answer.
 */
export const hasGap = (phrase: string) => /…|_|\(/.test(phrase)

/** Sounds the voice would spell out, as phonetic symbols (Piper reads `[[…]]` as they are). */
const SOUNDS: Readonly<Record<string, string>> = { eu: '[[øː]]', ch: '[[ɑx]]', 'be-': '[[bə]]' }

/** What the voice is asked to say: signs become pauses, long numbers are taken apart. */
function sayable(phrase: string): string {
  const sound = SOUNDS[phrase]
  if (sound) return sound
  return phrase
    .replaceAll('’', "'")
    .replace(/\s*(→|–|\/|:)\s*/g, ', ')
    .replace(/^-/, '')
    .replace(/(honderd|duizend)(?=\p{L})/gu, '$1 ')
    .trim()
}

/** The clips to record: key → what to say, sorted by key. */
export function recordingScript(phrases: readonly string[]): Map<string, string> {
  const whole = new Map<string, string>()
  const halves = new Map<string, string>()
  for (const phrase of phrases) {
    if (hasGap(phrase)) continue
    const key = phraseKey(phrase)
    const cut = phraseHalves(key, JOINS)
    if (cut) {
      halves.set(cut[0], `${sayable(cut[0])},`)
      halves.set(cut[1], `${sayable(cut[1])}.`)
    } else if (key && (whole.get(key)?.length ?? 0) < sayable(phrase).length) {
      // Of "Het huis" and "Het huis." the one with its full stop.
      whole.set(key, sayable(phrase))
    }
  }
  return new Map([...halves, ...whole].sort(([a], [b]) => (a < b ? -1 : 1)))
}
