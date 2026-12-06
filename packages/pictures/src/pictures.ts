/**
 * The picture set (docs/architecture/pictures.md): pictures are referenced by
 * name ("cow", "carrot"), never by file, so content stays the same when the
 * set is replaced. Each name has one SVG file, `svg/<name>.svg`, and its
 * source and licence here. Plain data: the app resolves names to URLs
 * (widgets, `pictureUrl`), the validator checks names with `isPicture`.
 *
 * The first set is a placeholder: a subset of Noto Emoji (Apache 2.0), chosen
 * for NMG years 1–2. Own drawings replace it later name by name.
 */

/** Where a picture comes from. */
export interface PictureSource {
  readonly name: string
  readonly url: string
  /** Commit or version the files were taken from. */
  readonly revision: string
  readonly author: string
  /** SPDX licence id; must be permissive (tools/check-licenses.mjs). */
  readonly license: string
}

export const PICTURE_SOURCES = {
  noto: {
    name: 'Noto Emoji (2D/svg)',
    url: 'https://github.com/googlefonts/noto-emoji',
    revision: '9411589157168199e31fab898cb64ea633b6b81a',
    author: 'Google',
    license: 'Apache-2.0',
  },
} as const satisfies Record<string, PictureSource>

export type PictureSourceId = keyof typeof PICTURE_SOURCES

export interface PictureInfo {
  /** Lowercase words joined by hyphens; the file is `svg/<name>.svg`. */
  readonly name: string
  readonly source: PictureSourceId
  /** The Unicode code point the source drew it for, e.g. "U+1F404" (emoji sources only). */
  readonly codepoint?: string
  /** What the source calls it (the Unicode name for emoji). */
  readonly original: string
  /** SPDX licence id of this file. */
  readonly license: string
}

const noto = (name: string, codepoint: string, original: string): PictureInfo => ({
  name,
  source: 'noto',
  codepoint: `U+${codepoint}`,
  original,
  license: PICTURE_SOURCES.noto.license,
})

export const PICTURES: readonly PictureInfo[] = [
  // Farm animals
  noto('cow', '1F404', 'cow'),
  noto('pig', '1F416', 'pig'),
  noto('sheep', '1F411', 'ewe'),
  noto('goat', '1F410', 'goat'),
  noto('horse', '1F40E', 'horse'),
  noto('hen', '1F414', 'chicken'),
  noto('chick', '1F424', 'baby chick'),
  noto('rooster', '1F413', 'rooster'),
  noto('duck', '1F986', 'duck'),
  noto('rabbit', '1F407', 'rabbit'),
  noto('dog', '1F415', 'dog'),
  noto('cat', '1F408', 'cat'),
  noto('bee', '1F41D', 'honeybee'),
  noto('mouse', '1F401', 'mouse'),
  // Forest, meadow and pond animals
  noto('fox', '1F98A', 'fox'),
  noto('hedgehog', '1F994', 'hedgehog'),
  noto('squirrel', '1F43F', 'chipmunk'),
  noto('deer', '1F98C', 'deer'),
  noto('owl', '1F989', 'owl'),
  noto('frog', '1F438', 'frog'),
  noto('fish', '1F41F', 'fish'),
  noto('snail', '1F40C', 'snail'),
  noto('butterfly', '1F98B', 'butterfly'),
  noto('ladybug', '1F41E', 'lady beetle'),
  noto('worm', '1FAB1', 'worm'),
  noto('caterpillar', '1F41B', 'bug'),
  noto('bird', '1F426', 'bird'),
  noto('beaver', '1F9AB', 'beaver'),
  // Vegetables and fruit
  noto('carrot', '1F955', 'carrot'),
  noto('potato', '1F954', 'potato'),
  noto('tomato', '1F345', 'tomato'),
  noto('cucumber', '1F952', 'cucumber'),
  noto('lettuce', '1F96C', 'leafy green'),
  noto('onion', '1F9C5', 'onion'),
  noto('garlic', '1F9C4', 'garlic'),
  noto('corn', '1F33D', 'ear of corn'),
  noto('broccoli', '1F966', 'broccoli'),
  noto('pepper', '1FAD1', 'bell pepper'),
  noto('peas', '1FADB', 'pea pod'),
  noto('apple', '1F34E', 'red apple'),
  noto('pear', '1F350', 'pear'),
  noto('cherries', '1F352', 'cherries'),
  noto('strawberry', '1F353', 'strawberry'),
  noto('grapes', '1F347', 'grapes'),
  noto('banana', '1F34C', 'banana'),
  noto('lemon', '1F34B', 'lemon'),
  noto('orange', '1F34A', 'tangerine'),
  noto('peach', '1F351', 'peach'),
  noto('chestnut', '1F330', 'chestnut'),
  // Food and where it comes from
  noto('wheat', '1F33E', 'sheaf of rice'),
  noto('bread', '1F35E', 'bread'),
  noto('cheese', '1F9C0', 'cheese wedge'),
  noto('milk', '1F95B', 'glass of milk'),
  noto('egg', '1F95A', 'egg'),
  noto('butter', '1F9C8', 'butter'),
  noto('honey', '1F36F', 'honey pot'),
  // Plants
  noto('seedling', '1F331', 'seedling'),
  noto('flower', '1F337', 'tulip'),
  noto('sunflower', '1F33B', 'sunflower'),
  noto('tree', '1F333', 'deciduous tree'),
  noto('evergreen', '1F332', 'evergreen tree'),
  noto('leaf', '1F343', 'leaf fluttering in wind'),
  noto('fallen-leaf', '1F342', 'fallen leaf'),
  noto('maple-leaf', '1F341', 'maple leaf'),
  noto('mushroom', '1F344', 'mushroom'),
  // Weather and seasons
  noto('sun', '2600', 'sun'),
  noto('cloud', '2601', 'cloud'),
  noto('rain', '1F327', 'cloud with rain'),
  noto('snow', '1F328', 'cloud with snow'),
  noto('snowflake', '2744', 'snowflake'),
  noto('snowman', '26C4', 'snowman without snow'),
  noto('wind', '1F32C', 'wind face'),
  noto('rainbow', '1F308', 'rainbow'),
  noto('thunder', '1F329', 'cloud with lightning'),
  noto('umbrella', '2614', 'umbrella with rain drops'),
  // Body and senses
  noto('eye', '1F441', 'eye'),
  noto('ear', '1F442', 'ear'),
  noto('nose', '1F443', 'nose'),
  noto('tongue', '1F445', 'tongue'),
  noto('mouth', '1F444', 'mouth'),
  noto('hand', '270B', 'raised hand'),
  noto('foot', '1F9B6', 'foot'),
  noto('tooth', '1F9B7', 'tooth'),
  // Health and hygiene
  noto('toothbrush', '1FAA5', 'toothbrush'),
  noto('soap', '1F9FC', 'soap'),
  noto('water', '1F4A7', 'droplet'),
  noto('cup', '1F964', 'cup with straw'),
  noto('bed', '1F6CF', 'bed'),
  noto('shower', '1F6BF', 'shower'),
  // Traffic and the way to school
  noto('traffic-light', '1F6A6', 'vertical traffic light'),
  noto('stop-sign', '1F6D1', 'stop sign'),
  noto('pedestrian', '1F6B6', 'person walking'),
  noto('children-crossing', '1F6B8', 'children crossing'),
  noto('car', '1F697', 'automobile'),
  noto('bicycle', '1F6B2', 'bicycle'),
  noto('bus', '1F68C', 'bus'),
  noto('train', '1F686', 'train'),
  noto('school', '1F3EB', 'school'),
  noto('backpack', '1F392', 'backpack'),
  noto('house', '1F3E0', 'house'),
  // Feelings
  noto('happy', '1F600', 'grinning face'),
  noto('sad', '1F622', 'crying face'),
  noto('angry', '1F620', 'angry face'),
  noto('scared', '1F628', 'fearful face'),
  // Time
  noto('clock', '23F0', 'alarm clock'),
]

/** Pattern of a picture name. */
export const PICTURE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

const NAMES: ReadonlySet<string> = new Set(PICTURES.map((p) => p.name))

/** The names of all pictures, in the order of the set. */
export const PICTURE_NAMES: readonly string[] = PICTURES.map((p) => p.name)

/** True when the set has a picture of this name. */
export function isPicture(name: unknown): boolean {
  return typeof name === 'string' && NAMES.has(name)
}

/** The entry of a picture, or undefined. */
export function pictureInfo(name: string): PictureInfo | undefined {
  return PICTURES.find((p) => p.name === name)
}
