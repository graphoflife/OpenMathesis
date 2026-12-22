/** What the catalog knows about one kind of scene: a file per kind, listed in `kinds/index.ts`. */
import type { Locale, Notation } from '@openmathesis/core'
import type { Add } from '../check.ts'
import type { Point } from '../types.ts'
import type { SceneWords } from '../words/types.ts'

/** The words and number forms of a locale, for writing a text alternative. */
export interface Speech {
  readonly locale: Locale
  readonly notation: Notation
  readonly w: SceneWords
  /** A number, rounded to thousandths. */
  readonly n: (x: number) => string
  /** A box, cell or label: its text or number, "leer" for null, "gesucht" for "?". */
  readonly field: (v: string | number | null | undefined) => string
  /** A point in the locale's notation: (2|3), (2 ; 3), (2, 3). */
  readonly coords: (p: Point) => string
  /** An operator sign as the locale writes it. */
  readonly op: (o: string) => string
}

export interface SceneKind<S> {
  /** Problems with the data; pack data is untrusted JSON, so values are checked, not only types. */
  readonly check: (scene: S, add: Add) => void
  /** The text alternative. */
  readonly describe: (scene: S, speech: Speech) => string
  /** The text alternative with `conceal`: the picture's name, never the values an item asks for. */
  readonly concealed: (scene: S, speech: Speech) => string
}
