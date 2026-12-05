/**
 * Avatar parts (PLAN.md 11: avatar builder). A figure is a few numbers: skin
 * tone, hair style and colour, eyes, mouth, an accessory and its colour, a
 * shirt and its colour, and a background. The parts are plain path data on a
 * 100 × 100 grid; each shape names a paint (skin, hair, …) that the app maps
 * to its avatar colour tokens. No faces of real people, no brands.
 */
import { createRng } from '@openmathesis/core'

export type AvatarPaint = 'skin' | 'hair' | 'shirt' | 'accent' | 'ink' | 'white' | 'cheek' | 'shade'

export interface AvatarShape {
  readonly d: string
  readonly paint: AvatarPaint
  /** Drawn as a line of this width instead of filled. */
  readonly stroke?: number
  readonly opacity?: number
}

export interface AvatarPart {
  /** Drawn behind the head (long hair, a ponytail). */
  readonly behind?: readonly AvatarShape[]
  /** Drawn over the face. */
  readonly front: readonly AvatarShape[]
}

export interface AvatarSpec {
  readonly skin: number
  readonly hair: number
  readonly hairColor: number
  readonly eyes: number
  readonly mouth: number
  readonly accessory: number
  readonly accessoryColor: number
  readonly shirt: number
  readonly shirtColor: number
  readonly background: number
}

/** A circle as path data. */
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`

/** Colours per paint, in the order of the tokens --avatar-<paint>-<n> (packages/ui avatar.css). */
export const AVATAR_PALETTES = {
  skin: 6,
  hair: 8,
  shirt: 8,
  accent: 8,
  background: 8,
} as const

/** Ears, head and neck: the same for everyone. */
export const AVATAR_HEAD: readonly AvatarShape[] = [
  { d: 'M43 58h14v16q-7 5-14 0z', paint: 'skin' },
  { d: 'M43 62h14v6q-7 4-14 0z', paint: 'shade', opacity: 0.14 },
  { d: circle(29.5, 48, 4.5), paint: 'skin' },
  { d: circle(70.5, 48, 4.5), paint: 'skin' },
  { d: 'M29 45c0-15 9-23 21-23s21 8 21 23c0 15-9 25-21 25s-21-10-21-25z', paint: 'skin' },
  { d: circle(38, 56, 3.5), paint: 'cheek', opacity: 0.35 },
  { d: circle(62, 56, 3.5), paint: 'cheek', opacity: 0.35 },
]

const SHOULDERS = 'M16 100c0-18 14-28 34-28s34 10 34 28z'

export const AVATAR_SHIRTS: readonly AvatarPart[] = [
  // T-shirt
  {
    front: [
      { d: SHOULDERS, paint: 'shirt' },
      { d: 'M42 72q8 9 16 0z', paint: 'skin' },
    ],
  },
  // Collar
  {
    front: [
      { d: SHOULDERS, paint: 'shirt' },
      { d: 'M42 72q8 9 16 0z', paint: 'skin' },
      { d: 'M41 71l9 9-5 5-8-10zM59 71l-9 9 5 5 8-10z', paint: 'white' },
    ],
  },
  // Hoodie
  {
    front: [
      { d: SHOULDERS, paint: 'shirt' },
      { d: 'M33 78c2-10 32-10 34 0-6-4-28-4-34 0z', paint: 'shade', opacity: 0.2 },
      { d: 'M44 80v10M56 80v10', paint: 'white', stroke: 2 },
    ],
  },
  // Stripes
  {
    front: [
      { d: SHOULDERS, paint: 'shirt' },
      { d: 'M20 86h60M17 95h66', paint: 'white', stroke: 3.5, opacity: 0.6 },
      { d: 'M42 72q8 9 16 0z', paint: 'skin' },
    ],
  },
]

const FRINGE = 'M28 46c-1-20 10-28 22-28s23 8 22 28c-6-10-14-16-22-17-6 4-14 8-22 17z'

export const AVATAR_HAIR: readonly AvatarPart[] = [
  // Short
  {
    front: [
      {
        d: 'M28 46c-2-20 10-28 22-28 14 0 25 8 22 28-2-8-6-13-10-15-7 4-20 4-26 0-4 3-6 9-8 15z',
        paint: 'hair',
      },
    ],
  },
  // Bowl
  {
    front: [
      {
        d: 'M28 48c-3-24 10-31 22-31s25 7 22 31h-4c0-8-2-11-4-13H36c-2 2-4 5-4 13z',
        paint: 'hair',
      },
    ],
  },
  // Long
  {
    behind: [{ d: 'M27 44c-2-24 13-28 23-28 12 0 25 6 23 28l3 42c-8 4-44 4-52 0z', paint: 'hair' }],
    front: [{ d: FRINGE, paint: 'hair' }],
  },
  // Ponytail
  {
    behind: [{ d: 'M64 28c18 0 22 22 16 42-4-10-6-24-14-30z', paint: 'hair' }],
    front: [{ d: FRINGE, paint: 'hair' }],
  },
  // Bun
  {
    behind: [{ d: circle(50, 16, 10), paint: 'hair' }],
    front: [
      { d: 'M28 44c-1-18 10-24 22-24s23 6 22 24c-4-10-12-14-22-14s-18 4-22 14z', paint: 'hair' },
    ],
  },
  // Curly
  {
    front: [
      {
        d: [
          circle(32, 34, 8),
          circle(40, 25, 9),
          circle(50, 21, 10),
          circle(60, 25, 9),
          circle(68, 34, 8),
          circle(29, 44, 6),
          circle(71, 44, 6),
        ].join(''),
        paint: 'hair',
      },
    ],
  },
  // Spiky
  {
    front: [
      {
        d: 'M28 44l2-18 6 4 4-14 6 10 6-14 4 14 7-10 1 14 7-4 1 18c-6-8-14-11-22-11s-16 3-22 11z',
        paint: 'hair',
      },
    ],
  },
  // Buzz
  {
    front: [
      {
        d: 'M29 42c0-16 10-21 21-21s21 5 21 21c-5-9-13-12-21-12s-16 3-21 12z',
        paint: 'hair',
        opacity: 0.85,
      },
    ],
  },
  // Braids
  {
    behind: [
      {
        d: 'M27 44c-3 16-1 30 3 40h6c-3-12-4-26-3-38zM73 44c3 16 1 30-3 40h-6c3-12 4-26 3-38z',
        paint: 'hair',
      },
    ],
    front: [
      { d: 'M28 46c-1-20 10-28 22-28s23 8 22 28c-6-12-16-18-22-20-6 2-16 8-22 20z', paint: 'hair' },
    ],
  },
  // Headscarf
  {
    behind: [{ d: 'M24 50c-2-30 14-37 26-37s28 7 26 37l2 28c-12 6-44 6-56 0z', paint: 'hair' }],
    front: [
      {
        d: 'M27 46c0-22 11-29 23-29s23 7 23 29v14c-3-10-4-20-7-26-8-6-24-6-32 0-3 6-4 16-7 26z',
        paint: 'hair',
      },
    ],
  },
  // None
  { front: [] },
]

const EYE_L = 42
const EYE_R = 58
const EYE_Y = 47

export const AVATAR_EYES: readonly AvatarPart[] = [
  // Dots
  { front: [{ d: circle(EYE_L, EYE_Y, 2.6) + circle(EYE_R, EYE_Y, 2.6), paint: 'ink' }] },
  // Happy
  {
    front: [
      { d: `M${EYE_L - 3.5} 48q3.5-4 7 0M${EYE_R - 3.5} 48q3.5-4 7 0`, paint: 'ink', stroke: 2.2 },
    ],
  },
  // Big
  {
    front: [
      { d: circle(EYE_L, EYE_Y, 4.2) + circle(EYE_R, EYE_Y, 4.2), paint: 'white' },
      { d: circle(EYE_L, EYE_Y, 2.4) + circle(EYE_R, EYE_Y, 2.4), paint: 'ink' },
      {
        d: circle(EYE_L + 0.9, EYE_Y - 0.9, 0.8) + circle(EYE_R + 0.9, EYE_Y - 0.9, 0.8),
        paint: 'white',
      },
    ],
  },
  // Calm
  { front: [{ d: `M${EYE_L - 3.5} 47.5h7M${EYE_R - 3.5} 47.5h7`, paint: 'ink', stroke: 2.2 }] },
  // Wink
  {
    front: [
      { d: circle(EYE_L, EYE_Y, 2.6), paint: 'ink' },
      { d: `M${EYE_R - 3.5} 48q3.5-4 7 0`, paint: 'ink', stroke: 2.2 },
    ],
  },
]

export const AVATAR_MOUTHS: readonly AvatarPart[] = [
  // Smile
  { front: [{ d: 'M44 57q6 5 12 0', paint: 'ink', stroke: 2.2 }] },
  // Grin
  {
    front: [
      { d: 'M43 56q7 10 14 0z', paint: 'ink' },
      { d: 'M45 56.4h10v1.8h-10z', paint: 'white' },
    ],
  },
  // Oh
  { front: [{ d: circle(50, 58.5, 2.2), paint: 'ink' }] },
  // Calm
  { front: [{ d: 'M45 58q5 2 10 0', paint: 'ink', stroke: 2.2 }] },
  // Tongue
  {
    front: [
      { d: 'M43 56q7 10 14 0z', paint: 'ink' },
      { d: 'M47 60q3 4 6 0z', paint: 'cheek' },
    ],
  },
]

export const AVATAR_ACCESSORIES: readonly AvatarPart[] = [
  // None
  { front: [] },
  // Glasses
  {
    front: [
      {
        d: circle(EYE_L, EYE_Y, 6) + circle(EYE_R, EYE_Y, 6) + 'M48 47h4M36 46l-6-1M64 46l6-1',
        paint: 'ink',
        stroke: 1.6,
      },
    ],
  },
  // Coloured glasses
  {
    front: [
      {
        d: circle(EYE_L, EYE_Y, 6) + circle(EYE_R, EYE_Y, 6) + 'M48 47h4',
        paint: 'accent',
        stroke: 2.4,
      },
    ],
  },
  // Cap
  {
    front: [
      { d: 'M26 38c0-18 12-24 24-24s24 6 24 24z', paint: 'accent' },
      { d: 'M50 34l34 2c-2 4-24 4-34 2z', paint: 'accent' },
      { d: 'M50 34l34 2c-2 4-24 4-34 2z', paint: 'shade', opacity: 0.2 },
    ],
  },
  // Headband
  { front: [{ d: 'M28 34c10-8 34-8 44 0v5c-10-8-34-8-44 0z', paint: 'accent' }] },
  // Flower
  {
    front: [
      {
        d:
          circle(68, 24, 3.5) +
          circle(74, 28, 3.5) +
          circle(72, 34, 3.5) +
          circle(65, 34, 3.5) +
          circle(63, 28, 3.5),
        paint: 'accent',
      },
      { d: circle(68.5, 29.5, 2.5), paint: 'white' },
    ],
  },
  // Earrings
  { front: [{ d: circle(29.5, 55, 2) + circle(70.5, 55, 2), paint: 'accent' }] },
  // Crown
  { front: [{ d: 'M34 24l3-14 7 8 6-10 6 10 7-8 3 14z', paint: 'accent' }] },
]

/** Number of choices per part, for the builder and for checking stored figures. */
export const AVATAR_CHOICES: Readonly<Record<keyof AvatarSpec, number>> = {
  skin: AVATAR_PALETTES.skin,
  hair: AVATAR_HAIR.length,
  hairColor: AVATAR_PALETTES.hair,
  eyes: AVATAR_EYES.length,
  mouth: AVATAR_MOUTHS.length,
  accessory: AVATAR_ACCESSORIES.length,
  accessoryColor: AVATAR_PALETTES.accent,
  shirt: AVATAR_SHIRTS.length,
  shirtColor: AVATAR_PALETTES.shirt,
  background: AVATAR_PALETTES.background,
}

export const AVATAR_FIELDS = Object.keys(AVATAR_CHOICES) as (keyof AvatarSpec)[]

/** A stored figure, or undefined when it is not one (old data, a hand-edited file). */
export function normalizeAvatar(value: unknown): AvatarSpec | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const v = value as Record<string, unknown>
  const out: Partial<Record<keyof AvatarSpec, number>> = {}
  for (const field of AVATAR_FIELDS) {
    const n = v[field]
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n >= AVATAR_CHOICES[field]) {
      return undefined
    }
    out[field] = n
  }
  return out as AvatarSpec
}

/** A figure that follows from a seed (the profile id): every student starts with one. */
export function avatarFromSeed(seed: string): AvatarSpec {
  const rng = createRng(`avatar:${seed}`)
  const pick = (field: keyof AvatarSpec) => rng.int(0, AVATAR_CHOICES[field] - 1)
  return {
    skin: pick('skin'),
    // Not "none" or the headscarf by chance: those are the student's own choice.
    hair: rng.int(0, AVATAR_HAIR.length - 3),
    hairColor: rng.int(0, 5),
    eyes: pick('eyes'),
    mouth: rng.int(0, 1),
    accessory: 0,
    accessoryColor: pick('accessoryColor'),
    shirt: pick('shirt'),
    shirtColor: pick('shirtColor'),
    background: pick('background'),
  }
}

/** The shapes of a figure, back to front. */
export function avatarLayers(spec: AvatarSpec): readonly AvatarShape[] {
  const hair = AVATAR_HAIR[spec.hair] ?? AVATAR_HAIR[0]!
  const shirt = AVATAR_SHIRTS[spec.shirt] ?? AVATAR_SHIRTS[0]!
  return [
    ...(hair.behind ?? []),
    ...shirt.front,
    ...AVATAR_HEAD,
    ...(AVATAR_EYES[spec.eyes]?.front ?? []),
    ...(AVATAR_MOUTHS[spec.mouth]?.front ?? []),
    ...hair.front,
    ...(AVATAR_ACCESSORIES[spec.accessory]?.front ?? []),
  ]
}
