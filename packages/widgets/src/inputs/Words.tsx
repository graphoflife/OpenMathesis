/**
 * Inputs for words in a target language (docs/specs/answers.md, text and
 * tiles): a text field with the device keyboard and a row of accented
 * letters, and a sentence built from word tiles. Both edit a draft; checking
 * is the app's job. No pen and no keypad.
 */
import { useRef } from 'react'
import type { AnswerInput as Draft } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { RichText } from '../rich/RichText.tsx'
import type { InputLabels } from './labels.ts'
import inputs from './inputs.module.css'
import styles from './words.module.css'

/** Accented letters a language needs beyond a German keyboard, by primary language subtag. */
const ACCENT_KEYS: Readonly<Record<string, readonly string[]>> = {
  nl: ['ë', 'é', 'ï', 'ö'],
}

/** The accented letters offered for a language (none when its keyboard has them all). */
export function accentKeys(lang: string): readonly string[] {
  return ACCENT_KEYS[lang.split('-')[0]!.toLowerCase()] ?? []
}

interface WordsProps {
  value: Draft
  onChange: (value: Draft) => void
  disabled?: boolean
  labels: InputLabels
}

/**
 * One text field in the language `lang`: no capitals, spelling check or
 * autocorrect from the device (they would fix the answer for the student).
 * Enter checks. The accent keys type at the caret and keep the focus (and the
 * phone's keyboard) in the field.
 */
export function WordsInput({
  spec,
  value,
  onChange,
  onSubmit,
  disabled,
  autoFocus,
  labels,
}: WordsProps & {
  spec: Extract<InputSpec, { kind: 'text' }>
  onSubmit: () => void
  autoFocus?: boolean
}) {
  const text = value.kind === 'text' ? value.text : ''
  const field = useRef<HTMLInputElement>(null)
  const keys = accentKeys(spec.lang)

  const insert = (letter: string) => {
    const el = field.current
    const start = el?.selectionStart ?? text.length
    const end = el?.selectionEnd ?? text.length
    onChange({ kind: 'text', text: text.slice(0, start) + letter + text.slice(end) })
    const caret = start + letter.length
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(caret, caret)
    })
  }

  return (
    <div className={styles.words}>
      <span className={inputs.labelled}>
        {spec.before ? <RichText text={spec.before} className={inputs.word} /> : null}
        <input
          ref={field}
          type="text"
          lang={spec.lang}
          className={styles.field}
          value={text}
          aria-label={labels.answer}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="done"
          disabled={disabled}
          autoFocus={autoFocus}
          data-words
          onChange={(e) => onChange({ kind: 'text', text: e.target.value })}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault()
            if (text.trim() !== '') onSubmit()
          }}
        />
        {spec.after ? <RichText text={spec.after} className={inputs.word} /> : null}
      </span>
      {keys.length > 0 ? (
        <div className={styles.accents} role="group" aria-label={labels.accents}>
          {keys.map((letter) => (
            <button
              key={letter}
              type="button"
              lang={spec.lang}
              className={`${inputs.key} ${styles.accent}`}
              disabled={disabled}
              data-accent={letter}
              // Keep the focus in the field: the phone's keyboard stays open.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insert(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/**
 * Tiles: tap a word to append it to the sentence, tap a word in the sentence
 * to put it back. A used tile leaves an empty space in the pool, so the other
 * tiles stay where they are. Tab, Enter and Space work the same way; screen
 * readers hear the sentence as a numbered list.
 */
export function TilesInput({
  tiles,
  lang,
  value,
  onChange,
  disabled,
  labels,
}: WordsProps & { tiles: readonly string[]; lang: string }) {
  const order = value.kind === 'tiles' ? value.order : []
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const focus = (tile: number | undefined) =>
    requestAnimationFrame(() => (tile === undefined ? undefined : buttons.current[tile]?.focus()))
  const pool = tiles.flatMap((_, i) => (order.includes(i) ? [] : [i]))

  const add = (tile: number) => {
    if (disabled) return
    onChange({ kind: 'tiles', order: [...order, tile] })
    const at = pool.indexOf(tile)
    focus(pool[at + 1] ?? pool[at - 1])
  }
  const putBack = (tile: number) => {
    if (disabled) return
    onChange({ kind: 'tiles', order: order.filter((i) => i !== tile) })
    focus(tile)
  }

  return (
    <div className={styles.tiles} data-tiles>
      <ol className={styles.line} aria-label={labels.sentence} data-line>
        {order.length === 0 ? (
          <li className={styles.emptyLine}>
            <span className="visually-hidden">{labels.empty}</span>
          </li>
        ) : (
          order.map((tile) => (
            <li key={tile}>
              <button
                type="button"
                className={`${styles.tile} ${styles.placed}`}
                disabled={disabled}
                data-placed={tile}
                onClick={() => putBack(tile)}
              >
                <span lang={lang}>{tiles[tile]}</span>
                <span className="visually-hidden">, {labels.takeBack}</span>
              </button>
            </li>
          ))
        )}
      </ol>
      <div className={styles.pool} role="group" aria-label={labels.tiles} data-pool>
        {tiles.map((word, i) =>
          order.includes(i) ? (
            <span key={i} className={`${styles.tile} ${styles.used}`} aria-hidden="true">
              {word}
            </span>
          ) : (
            <button
              key={i}
              ref={(el) => {
                buttons.current[i] = el
              }}
              type="button"
              className={styles.tile}
              disabled={disabled}
              data-tile={i}
              onClick={() => add(i)}
            >
              <span lang={lang}>{word}</span>
            </button>
          ),
        )}
      </div>
    </div>
  )
}
