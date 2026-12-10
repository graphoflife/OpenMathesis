/**
 * Built-in sound sets (PLAN.md 11: "choice of reward animation and sound
 * set"). Notes are synthesized by the app (WebAudio), so there are no sound
 * files and nothing to license. Only good moments have a sound: a correct
 * answer, a mastered skill, a found sticker. A wrong answer is silent.
 */
import type { LocalizedText } from '@openmathesis/core'
import { type ThemeNote, type ThemeSounds } from '@openmathesis/pack-sdk/theme'

export interface SoundSet {
  readonly id: string
  readonly names: LocalizedText
  readonly sounds: ThemeSounds
}

const notes = (
  wave: ThemeNote['wave'],
  d: number,
  list: readonly (readonly [number, number])[],
  gain?: number,
): ThemeNote[] =>
  list.map(([f, at]) => ({ f, at, d, ...(wave ? { wave } : {}), ...(gain ? { gain } : {}) }))

// Pitches (Hz) of a C major scale and its octave.
const C5 = 523.25
const E5 = 659.25
const G5 = 783.99
const A5 = 880
const C6 = 1046.5
const E6 = 1318.5
const G6 = 1568

export const SOUND_SETS: readonly SoundSet[] = [
  {
    id: 'chimes',
    names: {
      'de-CH': 'Glöckchen',
      'fr-CH': 'Clochettes',
      'it-CH': 'Campanelli',
      en: 'Chimes',
      rm: 'Zampugns',
    },
    sounds: {
      correct: notes('sine', 0.18, [
        [A5, 0],
        [E6, 0.09],
      ]),
      mastered: notes('sine', 0.3, [
        [C6, 0],
        [E6, 0.12],
        [G6, 0.24],
        [C6, 0.36],
      ]),
      collect: notes('sine', 0.22, [
        [G5, 0],
        [C6, 0.1],
        [E6, 0.2],
      ]),
    },
  },
  {
    id: 'marimba',
    names: {
      'de-CH': 'Marimba',
      'fr-CH': 'Marimba',
      'it-CH': 'Marimba',
      en: 'Marimba',
      rm: 'Marimba',
    },
    sounds: {
      correct: notes(
        'triangle',
        0.12,
        [
          [C5, 0],
          [G5, 0.08],
        ],
        0.9,
      ),
      mastered: notes(
        'triangle',
        0.16,
        [
          [C5, 0],
          [E5, 0.1],
          [G5, 0.2],
          [C6, 0.3],
          [G5, 0.4],
          [C6, 0.5],
        ],
        0.9,
      ),
      collect: notes(
        'triangle',
        0.14,
        [
          [E5, 0],
          [G5, 0.09],
          [A5, 0.18],
          [E6, 0.27],
        ],
        0.9,
      ),
    },
  },
  {
    id: 'bubbles',
    names: { 'de-CH': 'Blubbern', 'fr-CH': 'Bulles', 'it-CH': 'Bolle', en: 'Bubbles', rm: 'Bulas' },
    sounds: {
      correct: notes('sine', 0.06, [
        [600, 0],
        [900, 0.05],
        [1300, 0.1],
      ]),
      mastered: notes('sine', 0.06, [
        [500, 0],
        [700, 0.05],
        [950, 0.1],
        [1250, 0.15],
        [1600, 0.2],
        [1900, 0.25],
      ]),
      collect: notes('sine', 0.07, [
        [800, 0],
        [1200, 0.07],
        [800, 0.14],
        [1600, 0.21],
      ]),
    },
  },
  {
    id: 'retro',
    names: { 'de-CH': 'Retro', 'fr-CH': 'Rétro', 'it-CH': 'Retrò', en: 'Retro', rm: 'Retro' },
    sounds: {
      correct: notes(
        'square',
        0.08,
        [
          [C6, 0],
          [G6, 0.07],
        ],
        0.35,
      ),
      mastered: notes(
        'square',
        0.09,
        [
          [C5, 0],
          [E5, 0.08],
          [G5, 0.16],
          [C6, 0.24],
          [E6, 0.32],
          [G6, 0.4],
        ],
        0.35,
      ),
      collect: notes(
        'square',
        0.08,
        [
          [G5, 0],
          [G6, 0.08],
          [E6, 0.16],
          [C6, 0.24],
        ],
        0.35,
      ),
    },
  },
]
