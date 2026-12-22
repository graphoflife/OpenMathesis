/**
 * Recorded phrases of a language pack (docs/architecture/dutch.md 5): the words and sentences of
 * its target language as sound files, so they can be heard on a device without a voice for that
 * language. The files are made by tools/voice; the app plays them. A few long parts hold all the
 * clips one after the other (each a complete Ogg Opus file), in the order of `phrases`.
 */
export interface RecordingIndex {
  /** The language of the phrases, e.g. `nl-NL`. */
  readonly lang: string
  /** The voice, its source and its licence. */
  readonly voice: string
  readonly license: string
  /**
   * Openings of a second half (`is erg`): a phrase that is not recorded whole may be put together
   * from two recorded halves, the second starting with one of these.
   */
  readonly joins: readonly string[]
  /** `phraseKey` of every clip. */
  readonly phrases: readonly string[]
  /** Length of each clip in bytes. */
  readonly bytes: readonly number[]
  /** Index of the first clip of each part. */
  readonly parts: readonly number[]
}

/** Where a clip is: bytes `start` to `end` of a part. */
export interface Clip {
  readonly part: number
  readonly start: number
  readonly end: number
}

/** A phrase as recordings are looked up: case, spacing and the final full stop do not matter. */
export function phraseKey(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('’', "'")
    .replace(/\s+/g, ' ')
    .replace(/[\s.]+$/, '')
    .trim()
}

/** The two halves of a key at one of the `joins`, or undefined. */
export function phraseHalves(
  key: string,
  joins: readonly string[],
): readonly [string, string] | undefined {
  for (const join of joins) {
    const at = key.indexOf(` ${join} `)
    if (at > 0) return [key.slice(0, at), key.slice(at + 1)]
  }
  return undefined
}

/** Finds the clips of a phrase, in the order to play them; undefined when it is not recorded. */
export function recordingLookup(
  index: RecordingIndex,
): (text: string) => readonly Clip[] | undefined {
  const clips = new Map<string, Clip>()
  let part = -1
  let start = 0
  index.phrases.forEach((phrase, i) => {
    if (index.parts[part + 1] === i) {
      part++
      start = 0
    }
    const end = start + index.bytes[i]!
    clips.set(phrase, { part, start, end })
    start = end
  })
  return (text) => {
    const key = phraseKey(text)
    const whole = clips.get(key)
    if (whole) return [whole]
    const halves = phraseHalves(key, index.joins)?.map((half) => clips.get(half))
    return halves?.every((c) => c !== undefined) ? halves : undefined
  }
}
