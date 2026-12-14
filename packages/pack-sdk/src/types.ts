/**
 * The pack contract (PLAN.md section 7, spec: docs/specs/problem-contract.md).
 *
 * Everything a pack returns is plain JSON, so it can cross a sandbox boundary.
 * `generate` is the only function that receives randomness; `answer`, `bugs`,
 * `render`, `explain` and `hints` are pure functions of the generated data
 * (and the locale toolkit), so an instance looks the same on every device, in
 * every language and on paper.
 */
import type {
  AnswerSpec,
  AnswerValue,
  AreaDef,
  Locale,
  LocalizedText,
  Rng,
  UnitId,
} from '@openmathesis/core'
import type { SKILL_KINDS, TIERS } from './ids.ts'
import type { Scene } from './scenes/index.ts'
import type { Toolkit } from './toolkit.ts'

export type SkillId = string
export type TopicId = string
export type GeneratorId = string
export type LessonId = string

/**
 * Rich text: plain text with inline math between dollar signs, written in
 * LaTeX: "Berechne $\frac{1}{4} + \frac{1}{6}$." A literal dollar is `\$`.
 * Build math with the toolkit (`t.math(expr)`), never by hand-formatting numbers.
 * Words in a target language are marked `⟦nl-NL|het huis⟧` (`t.foreign`, rich.ts).
 */
export type Rich = string

/**
 * Something shown and read aloud: rich text plus its spoken form (no LaTeX;
 * words in a target language keep their `⟦lang|…⟧` marks, so the device
 * voice of that language reads them).
 */
export interface Said {
  readonly text: Rich
  readonly spoken: string
}

// Curriculum -----------------------------------------------------------------------

export type { AreaDef }

/**
 * Topic icons (PLAN.md section 12): a fixed catalogue of pictograms the app
 * bundles, named by what they show, so a pack stays plain data. Packs pick one
 * per topic; the app draws it.
 */
export const TOPIC_ICONS = [
  'tally',
  'plus-minus',
  'plus',
  'minus',
  'times',
  'divide',
  'equal',
  'approx',
  'percent',
  'columns',
  'grid',
  'hash',
  'number-line',
  'pie',
  'pizza',
  'coins',
  'banknote',
  'thermometer',
  'superscript',
  'radical',
  'variable',
  'parentheses',
  'sigma',
  'pi',
  'scale',
  'ruler',
  'clock',
  'calendar',
  'weight',
  'cylinder',
  'cube',
  'triangle',
  'circle',
  'square',
  'hexagon',
  'shapes',
  'compass',
  'mirror',
  'rotate',
  'axes',
  'map',
  'bar-chart',
  'line-chart',
  'curve',
  'scatter',
  'scaling',
  'dice',
  'shuffle',
  'puzzle',
  'pattern',
  'infinity',
  'binary',
  'layers',
  'target',
  'calculator',
  'paw',
  'chat',
] as const

export type TopicIcon = (typeof TOPIC_ICONS)[number]

export interface TopicDef {
  readonly id: TopicId
  /** Id of one of the pack's areas. */
  readonly area: string
  readonly names: LocalizedText
  /** Pictogram from `TOPIC_ICONS`, shown on the overview pages. */
  readonly icon: TopicIcon
  /** First and last school year in which the topic is taught. */
  readonly years: readonly [number, number]
  readonly skills: readonly SkillId[]
  readonly lp21?: readonly string[]
}

export type SkillKind = (typeof SKILL_KINDS)[number]
export type Tier = (typeof TIERS)[number]

export interface SkillDef {
  readonly id: SkillId
  /** Stable number for compact export; never reused or renumbered. */
  readonly index: number
  readonly topic: TopicId
  readonly names: LocalizedText
  /** Expected school year: 1.0 = start of year 1, 9.9 = end of year 9. */
  readonly year: number
  readonly tier: Tier
  readonly kind: SkillKind
  readonly prerequisites: readonly SkillId[]
  readonly lp21?: readonly string[]
  /**
   * A puzzle format (number walls, arithmetic triangles, operative series): the
   * stretch slot offers it now and then once its prerequisites are there, also
   * when the skill itself is known.
   */
  readonly puzzle?: boolean
  /**
   * Writing follows recognising, card by card: this fact skill (write the word) follows the
   * cards of `skill` (know the picture card), one of its prerequisites. It opens once one card
   * is known, and a new fact `f` waits until its card is known: `${cardPrefix}${f}`, or that of
   * one of its dotted parts (`huis.plural` waits for `${cardPrefix}huis`). Facts without a card
   * are free (PLAN.md 18 C).
   */
  readonly follows?: { readonly skill: SkillId; readonly cardPrefix: string }
}

// Problems -------------------------------------------------------------------------

/**
 * The unit of an answer box, plain text in the prompt's locale ("cm", "m²",
 * "min", "Fr."). Shown after the box, or before it when `before` is set
 * ("Fr. □"), and part of the box's accessible name. It belongs to the input:
 * the answer is the bare number.
 */
export interface InputUnit {
  readonly text: string
  readonly before?: boolean
}

/** Which input the app shows for an answer. */
export type InputSpec =
  /**
   * Digit keypad (or keyboard); `before`/`after` label the box, e.g. "x =".
   * A unit goes in `unit`.
   */
  | {
      readonly kind: 'number'
      readonly keypad?: 'digits' | 'decimal' | 'signed' | 'signedDecimal'
      readonly before?: Rich
      readonly after?: Rich
      readonly unit?: InputUnit
    }
  /** Fraction boxes; `mixed` adds a box for the whole part. */
  | {
      readonly kind: 'fraction'
      readonly mixed?: boolean
      readonly before?: Rich
      readonly unit?: InputUnit
    }
  /** A math field for terms (MathLive) with a reduced virtual keyboard. */
  | { readonly kind: 'expression'; readonly variables: readonly string[]; readonly before?: Rich }
  /**
   * Options to tap. `pictures` (names from the picture set, parallel to
   * `options`) shows each option as a large picture with its label below; the
   * label stays the option's accessible name and what is read aloud.
   */
  | {
      readonly kind: 'choice'
      readonly options: readonly Rich[]
      readonly pictures?: readonly string[]
      /**
       * With `pictures`: show the pictures only. The labels stay the options'
       * accessible names but are not shown, for items where the written word
       * would give the answer away ("which picture is the cow?", decks).
       */
      readonly pictureOnly?: boolean
    }
  | { readonly kind: 'quotientRemainder' }
  /** Two boxes ( x | y ) for a point in the coordinate system. */
  | { readonly kind: 'point' }
  /**
   * One number box per part of a compound answer, each followed by its unit
   * in the prompt's locale ("3 m 45 cm": units ["m", "cm"]), 2 or 3 parts.
   * `layout: 'vector'` stacks the boxes in a column between round brackets,
   * for the coordinates of a vector; the units then name the coordinates
   * ("x", "y", "z") for screen readers and typed text and are not shown.
   * `signed` adds a minus key, for parts that can be negative (a vector
   * always has one).
   */
  | {
      readonly kind: 'compound'
      readonly units: readonly string[]
      readonly layout?: 'vector'
      readonly signed?: boolean
    }
  /**
   * Sort 3–8 items into 2–3 groups (baskets) by tapping an item, then its
   * group. Answer: `{ kind: 'sort', groups }`, the group index per item.
   */
  | {
      readonly kind: 'sort'
      readonly items: readonly PictureItem[]
      readonly groups: readonly PictureItem[]
    }
  /**
   * Put 3–8 items in sequence by tapping them into numbered slots. Items are
   * shown in the given order (the generator shuffles them with its RNG).
   * Answer: `{ kind: 'order', order }`, the item indices in the right order.
   */
  | { readonly kind: 'order'; readonly items: readonly PictureItem[] }
  /**
   * Words or a short sentence typed in a target language (`lang`, BCP 47,
   * e.g. `nl-NL`): one text field with the device keyboard, and keys for the
   * language's accented letters. `before`/`after` label the field.
   * Answer: `{ kind: 'text', accept }` (docs/specs/answers.md, text).
   */
  | {
      readonly kind: 'text'
      readonly lang: string
      readonly before?: Rich
      readonly after?: Rich
    }
  /**
   * Build a sentence from word tiles in `lang`: `tiles` in display order (the
   * generator shuffles them with its RNG and adds one to three distractors).
   * Tap a tile to append it, tap a placed tile to return it.
   * Answer: `{ kind: 'tiles', tiles, accept }` with the same tiles.
   */
  | { readonly kind: 'tiles'; readonly tiles: readonly string[]; readonly lang: string }

/**
 * An item, group or option for young learners: a short label (read aloud,
 * the accessible name) and optionally a picture from the picture set, by name.
 */
export interface PictureItem {
  readonly label: Rich
  readonly picture?: string
}

export interface Prompt extends Said {
  /**
   * The longer instruction behind the "?" beside a short prompt: what exactly
   * to do, for prompts that need more than one sentence. Optional; the app adds
   * how to enter the answer by itself. The calculation in `text` is shown on
   * its own line (`layoutPrompt`).
   */
  readonly details?: Said
  readonly scenes?: readonly Scene[]
  readonly input: InputSpec
}

/** One step of a worked solution (PLAN.md 7.3). */
export interface Step extends Said {
  /** Displayed math for the step, LaTeX without dollars. */
  readonly math?: string
  readonly scene?: Scene
  /** The sub-skill this step exercises. */
  readonly uses?: SkillId
  /**
   * An expandable sub-solution: another generator's data. The app expands it
   * with that generator's `explain` when the student's mastery of `skill` is low.
   */
  readonly sub?: {
    readonly skill: SkillId
    readonly generator: GeneratorId
    readonly data: unknown
  }
}

/** A known wrong answer and the misconception behind it. */
export interface BugDef {
  /** `<skill id>.<description>`, as listed in the topic's theory note. */
  readonly tag: string
  readonly answer: AnswerValue
}

export interface LevelDef {
  /** Difficulty offset in logits relative to the skill (PLAN.md 8.1). */
  readonly b: number
  /** What a teacher would call this level, e.g. "with crossing ten". */
  readonly names: LocalizedText
  /**
   * Beyond the core requirement (Erweiterung): offered to strong students but
   * not needed for mastery. Mastery is measured at the hardest level without
   * this flag (PLAN.md 8.1).
   */
  readonly extended?: boolean
  /**
   * What the device must have for this level's problems, e.g. a voice for
   * listening items: `{ voice: 'nl-NL' }`. Without it the app asks another
   * level or generator of the skill (`usableLevel`).
   */
  readonly needs?: Needs
}

/** What a level's problems need from the device. */
export interface Needs {
  /** A speech voice for this language (BCP 47, e.g. `nl-NL`). */
  readonly voice?: string
}

export interface GeneratorDef<Data, Level extends LevelDef = LevelDef> {
  readonly id: GeneratorId
  readonly skill: SkillId
  /** 3–6 levels, easiest first. */
  readonly levels: readonly Level[]
  /**
   * Builds language-neutral data from a nice answer. The only function with randomness. Written by
   * `defineGenerator` from `candidate` and `fallback` when the generator samples (most do).
   */
  generate(level: Level, rng: Rng): Data
  /** A sampling generator's raw draw: `generate` keeps the first that `check` passes. */
  candidate?(level: Level, rng: Rng): Data
  /**
   * What a sampling generator gives when no draw passes within its attempts; `omp validate` runs
   * `check` on every level's fallback.
   */
  fallback?(level: Level): Data
  /** Draws before the fallback (default `SAMPLE_ATTEMPTS`). */
  readonly attempts?: number
  answer(data: Data): AnswerSpec
  bugs?(data: Data): readonly BugDef[]
  render(data: Data, t: Toolkit): Prompt
  explain(data: Data, t: Toolkit): readonly Step[]
  /** Graded hints: a strategic nudge first, concrete last. */
  hints?(data: Data, t: Toolkit): readonly Said[]
  /** Feedback for a tagged wrong answer. */
  feedback?(tag: string, data: Data, t: Toolkit): Said | undefined
  /**
   * For skills of kind `fact`: the fact an instance asks for, as a short
   * stable key ("7x8"; the same for 8 · 7 and 56 : 8 = ? if they are one fact
   * to the student). Each fact gets its own review card (PLAN.md 8.2).
   */
  fact?(data: Data): string
  /**
   * The facts of a level in the order new ones are introduced: useful and look-alike words first
   * (PLAN.md 18 C). Without it new facts come in random order.
   */
  factOrder?(level: Level): readonly string[]
  /**
   * A tight set the fact belongs to (colours, left and right): the engine does not ask two facts
   * of one set within a few items, so they are not mixed up with each other.
   */
  factSet?(fact: string): string | undefined
  /**
   * `false` keeps the generator out of printed exams and worksheets (PLAN.md
   * 10.2): a problem that only works on screen. Default: printable.
   */
  readonly printable?: boolean
  /**
   * Validation hook: problems with the data for this level (numbers outside the
   * level's declared ranges, degenerate cases). Empty when fine.
   */
  check?(data: Data, level: Level): readonly string[]
}

/** A generator with its data type erased, as stored in a pack. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyGenerator = GeneratorDef<any, LevelDef>

/** A concrete problem: everything needed to show it again on any device. */
export interface Instance {
  readonly generator: GeneratorId
  readonly level: number
  readonly seed: string
  readonly data: unknown
}

// Lessons --------------------------------------------------------------------------

export type LessonCard =
  /** Explanation with narration and an optional picture. */
  | { readonly kind: 'explain'; readonly said: Said; readonly scene?: Scene }
  /**
   * A worked example: the steps of an instance, revealed one by one. The
   * instance is generated from `seed`, or given as fixed `data` (a classic
   * example such as 1/4 + 1/6).
   */
  | ({ readonly kind: 'example' } & ExampleRef)
  /** Hand-over to practice with the given generator and level. */
  | {
      readonly kind: 'practice'
      readonly generator: GeneratorId
      readonly level: number
      readonly said: Said
    }

export interface LessonDef {
  readonly id: LessonId
  readonly skill: SkillId
  readonly names: LocalizedText
  /** Cards for a locale; a pure function of the toolkit. */
  cards(t: Toolkit): readonly LessonCard[]
}

// Summaries ------------------------------------------------------------------------

/** A worked example: a generator's instance with all its steps (lesson cards and summaries). */
export interface ExampleRef {
  readonly generator: GeneratorId
  readonly level: number
  readonly seed: string
  /** Fixed data instead of a generated instance (a classic example). */
  readonly data?: unknown
  readonly intro?: Said
}

/** One block of a topic summary. */
export type SummaryBlock =
  /** A heading inside the summary. */
  | { readonly kind: 'heading'; readonly said: Said }
  /** A paragraph. */
  | { readonly kind: 'text'; readonly said: Said }
  /** A key rule or idea, shown in a box; `math` is displayed below the text (LaTeX). */
  | { readonly kind: 'rule'; readonly said: Said; readonly math?: string }
  /** A picture with an optional caption. */
  | { readonly kind: 'picture'; readonly scene: Scene; readonly said?: Said }
  | ({ readonly kind: 'example' } & ExampleRef)
  /** Words of the topic and what they mean, at the student's language level. */
  | {
      readonly kind: 'words'
      readonly items: readonly { readonly word: Said; readonly meaning: Said }[]
    }

/**
 * "Theory to look at" (PLAN.md section 12): the key ideas, rules and notation
 * of a topic with one or two worked examples, read at one's own pace and
 * printable for the folder. Written with the topic's theory note.
 */
export interface SummaryDef {
  readonly topic: TopicId
  /** Blocks for a locale; a pure function of the toolkit. */
  blocks(t: Toolkit): readonly SummaryBlock[]
}

// Uses ("Wozu?") -------------------------------------------------------------------

/**
 * Whose perspective a use card shows (PLAN.md section 12): everyday life, a
 * trade learnt in a vocational training (EFZ/EBA), or a profession after
 * further schooling.
 */
export const USE_PERSPECTIVES = ['everyday', 'trade', 'study'] as const
export type UsePerspective = (typeof USE_PERSPECTIVES)[number]

/**
 * Areas of life and work, for the "Where maths is used" browse view. The app
 * names and draws them; packs pick one per card.
 */
export const USE_FIELDS = [
  'home',
  'money',
  'sport',
  'games',
  'travel',
  'nature',
  'construction',
  'wood-metal',
  'food',
  'health',
  'retail',
  'farming',
  'technical',
  'beauty',
  'office',
  'computing',
  'science',
  'design',
] as const
export type UseField = (typeof USE_FIELDS)[number]

/**
 * A small model to play with: one slider and the values it changes. Each
 * line's `expr` is a term in the slider's variable (core's parser, exact
 * arithmetic), e.g. a baker's flour `500 * n` for `n` loaves.
 */
export interface UseModel {
  /** One lowercase letter. */
  readonly variable: string
  readonly label: Said
  readonly min: number
  readonly max: number
  readonly step: number
  readonly start: number
  readonly lines: readonly {
    readonly label: Said
    readonly expr: string
    /**
     * Unit of the value, from core's unit table: shown as "Fr. 12.50" for `fr`
     * (core's `formatMoney`) and as "500 g" otherwise (symbol after a no-break space).
     */
    readonly unit?: UnitId
    /** A sign after the value that is not in the unit table ("%", "°C", "Ω"; plain text). */
    readonly suffix?: string
    /** Decimal places to round to (default: exact, at most 2). */
    readonly digits?: number
  }[]
}

export interface UseCard {
  /** Who: a person's role, "Bäckerin EFZ", "at home", "a game programmer". */
  readonly who: Said
  /** The situation in one or two sentences, with real numbers. */
  readonly said: Said
  readonly scene?: Scene
  readonly model?: UseModel
}

/** One "Wozu?" card: a real situation where the topic matters. */
export interface UseDef {
  readonly id: string
  readonly topic: TopicId
  /** First and last school year the situation suits. */
  readonly years: readonly [number, number]
  readonly perspective: UsePerspective
  readonly field: UseField
  /** The card for a locale; a pure function of the toolkit. */
  card(t: Toolkit): UseCard
}

// Decks (Lernkarten) ----------------------------------------------------------------

/**
 * A card of a deck (PLAN.md 7.9, docs/specs/decks.md): a picture, its name and
 * one short fact, plain JSON. Learned through the deck's generator
 * (`deckGenerator`): each card is a fact of the deck's skill with its own
 * review card (FSRS, PLAN.md 8.2), keyed by the card id.
 */
export interface CardDef {
  /** Unique in the pack, dotted lowercase words: `nmg.card.cow`. Stable: it keys the review card. */
  readonly id: string
  /** A picture name from the picture set (`@openmathesis/pictures`). */
  readonly picture: string
  /** What the picture is called, a word or two (also the answer option). */
  readonly names: LocalizedText
  /** One short sentence a young reader can read: "Die Kuh gibt Milch." */
  readonly fact: LocalizedText
  /** The link to the village for later (docs/architecture/nmg.md section 4); the feed ignores it. */
  readonly village?: { readonly item?: string; readonly place?: string }
  readonly tags?: readonly string[]
}

/**
 * A topic's deck of cards. `skill` is a skill of the topic with kind `fact`;
 * `deckGenerator(deck)` is its generator, so the cards enter the topic's feed
 * like any skill and every card is scheduled as a fact.
 */
export interface DeckDef {
  /** Dotted lowercase words: `nmg.farm-animals.deck`. */
  readonly id: string
  readonly topic: TopicId
  readonly skill: SkillId
  /** At least three (the wrong options come from the same deck). */
  readonly cards: readonly CardDef[]
  /**
   * The cards' names are words in this language (BCP 47, e.g. `nl-NL`, a
   * language pack's vocabulary): they are marked for the voice of that
   * language. The facts and prompts stay in the pack's locale.
   */
  readonly lang?: string
}

// Packs ----------------------------------------------------------------------------

/** Message catalog of a pack: key → ICU-lite message, per locale. */
export type Messages = Readonly<Record<Locale, Readonly<Record<string, string>>>>

/**
 * The language a language pack teaches (docs/architecture/dutch.md 5).
 * `lang` (BCP 47, e.g. `nl-NL`) is the voice its words need: the settings
 * say how to install one when it is missing. `autoSpeak`: a word or sentence
 * in `lang` is spoken once by itself when it first appears in a session.
 */
export interface PackLanguage {
  readonly lang: string
  readonly autoSpeak?: boolean
}

export interface PackDef {
  readonly id: string
  readonly version: string
  readonly kind: 'content'
  readonly subject: string
  readonly names: LocalizedText
  /**
   * The locales the pack's texts are written in (default: all five). In
   * another app locale its texts are shown in the first of them
   * (`packLocale`); the validator checks only these.
   */
  readonly locales?: readonly Locale[]
  /** For a language pack: the language it teaches. */
  readonly language?: PackLanguage
  readonly areas: readonly AreaDef[]
  readonly topics: readonly TopicDef[]
  readonly skills: readonly SkillDef[]
  readonly generators: readonly AnyGenerator[]
  readonly lessons: readonly LessonDef[]
  /** One summary per topic (PLAN.md section 12). */
  readonly summaries?: readonly SummaryDef[]
  /** "Wozu?" cards (PLAN.md section 12). */
  readonly uses?: readonly UseDef[]
  /** Decks of cards (Lernkarten), one per topic at most (PLAN.md 7.9). */
  readonly decks?: readonly DeckDef[]
  readonly messages: Messages
}
