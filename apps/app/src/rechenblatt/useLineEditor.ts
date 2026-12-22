/**
 * The lines of a sheet while they are edited: which one is current, where the caret goes after a
 * change, and the gliding of moved lines. What a line means is not its concern (SheetEditor.tsx).
 */
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { motionReduced } from '../appearance.ts'
import type { SheetLine } from '../data/model.ts'
import type { ResultView } from './display.ts'
import { moveFrom, slideIn } from './motion.ts'
import { newLine } from './useSheet.ts'

/** A pause in typing this long shows hints and announces the result. */
const QUIET_MS = 900

interface Focus {
  readonly id: string
  readonly caret: number
}

export type Insert = NonNullable<ResultView['insert']>

export function useLineEditor(lines: readonly SheetLine[], onChange: (lines: SheetLine[]) => void) {
  const [active, setActive] = useState<string | undefined>()
  /** The line being typed in, until a pause. */
  const [typing, setTyping] = useState<string | undefined>()
  /** The line typed in last: its result is announced after the pause. */
  const [typed, setTyped] = useState<string | undefined>()
  const inputs = useRef(new Map<string, HTMLInputElement>())
  const rows = useRef(new Map<string, HTMLLIElement>())
  const carets = useRef(new Map<string, number>())
  const focusNext = useRef<Focus | undefined>(undefined)
  const positions = useRef<Map<string, number> | undefined>(undefined)
  const quietTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const current =
    active !== undefined && lines.some((l) => l.id === active) ? active : lines.at(-1)?.id

  useEffect(() => () => clearTimeout(quietTimer.current), [])

  // After lines changed: glide moved lines from where they were, then focus.
  useLayoutEffect(() => {
    const before = positions.current
    positions.current = undefined
    if (before && !motionReduced()) {
      for (const [id, row] of rows.current) {
        const top = before.get(id)
        if (top === undefined) {
          slideIn(row)
          continue
        }
        const dy = top - row.getBoundingClientRect().top
        if (Math.abs(dy) > 1) moveFrom(row, dy)
      }
    }
    const target = focusNext.current
    focusNext.current = undefined
    if (target) {
      const input = inputs.current.get(target.id)
      input?.focus()
      input?.setSelectionRange(target.caret, target.caret)
    }
  }, [lines])

  /** Remember where every line is, before lines are added, removed or moved. */
  const snapshot = () => {
    positions.current = new Map(
      [...rows.current].map(([id, row]) => [id, row.getBoundingClientRect().top]),
    )
  }

  const commit = (next: SheetLine[], focus?: Focus) => {
    focusNext.current = focus
    onChange(next)
  }

  const typedIn = (id: string) => {
    setTyping(id)
    setTyped(id)
    clearTimeout(quietTimer.current)
    quietTimer.current = setTimeout(() => setTyping(undefined), QUIET_MS)
  }

  const edit = (id: string, text: string, caret: number | null) => {
    if (caret !== null) carets.current.set(id, caret)
    typedIn(id)
    onChange(lines.map((l) => (l.id === id ? { ...l, text } : l)))
  }

  /** Puts text at the caret (or over the selection) of a line. */
  const insertInto = (id: string, piece: string) => {
    const line = lines.find((l) => l.id === id)
    if (!line) return
    const input = inputs.current.get(id)
    const focused = input !== undefined && document.activeElement === input
    const start = focused
      ? (input.selectionStart ?? line.text.length)
      : (carets.current.get(id) ?? line.text.length)
    const end = focused ? (input.selectionEnd ?? start) : start
    const text = line.text.slice(0, start) + piece + line.text.slice(end)
    const caret = start + piece.length
    carets.current.set(id, caret)
    typedIn(id)
    commit(
      lines.map((l) => (l.id === id ? { ...l, text } : l)),
      { id, caret },
    )
  }

  const addLineAfter = (index: number, text = '') => {
    const line = newLine(text)
    snapshot()
    setActive(line.id)
    commit([...lines.slice(0, index + 1), line, ...lines.slice(index + 1)], {
      id: line.id,
      caret: text.length,
    })
  }

  const removeLine = (index: number) => {
    const line = lines[index]!
    if (lines.length === 1) {
      commit([{ ...line, text: '' }], { id: line.id, caret: 0 })
      return
    }
    const neighbour = lines[index - 1] ?? lines[index + 1]!
    snapshot()
    setActive(neighbour.id)
    commit(
      lines.filter((l) => l.id !== line.id),
      { id: neighbour.id, caret: neighbour.text.length },
    )
  }

  const moveLine = (index: number, delta: -1 | 1) => {
    const to = index + delta
    const line = lines[index]
    if (!line || to < 0 || to >= lines.length) return
    const next = [...lines]
    next.splice(index, 1)
    next.splice(to, 0, line)
    snapshot()
    commit(next, { id: line.id, caret: carets.current.get(line.id) ?? line.text.length })
  }

  const focusLine = (id: string) => {
    const input = inputs.current.get(id)
    if (!input) return
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
  }

  /** A tapped result goes into the current line; on its own line it starts a new line below. */
  const insertResult = (from: string, insert: Insert) => {
    const target = lines.find((l) => l.id === current)
    if (!target || target.id === from) {
      addLineAfter(
        lines.findIndex((l) => l.id === from),
        insert.text,
      )
      return
    }
    const others = target.text.trim() !== ''
    insertInto(target.id, insert.compound && others ? `(${insert.text})` : insert.text)
  }

  const keyDown = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.nativeEvent.isComposing) return
    const line = lines[index]!
    const before = lines[index - 1]
    const after = lines[index + 1]
    if (event.key === 'Enter') {
      event.preventDefault()
      addLineAfter(index)
    } else if (event.key === 'Backspace' && line.text === '' && lines.length > 1) {
      event.preventDefault()
      removeLine(index)
    } else if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault()
      moveLine(index, event.key === 'ArrowUp' ? -1 : 1)
    } else if (event.key === 'ArrowUp' && before && !event.shiftKey) {
      event.preventDefault()
      focusLine(before.id)
    } else if (event.key === 'ArrowDown' && after && !event.shiftKey) {
      event.preventDefault()
      focusLine(after.id)
    }
  }

  const rowRef = (id: string) => (row: HTMLLIElement | null) => {
    if (row) rows.current.set(id, row)
    else rows.current.delete(id)
  }
  const inputRef = (id: string) => (input: HTMLInputElement | null) => {
    if (input) inputs.current.set(id, input)
    else inputs.current.delete(id)
  }
  const caretAt = (id: string, caret: number) => void carets.current.set(id, caret)

  return {
    current,
    typing,
    typed,
    setActive,
    caretAt,
    rowRef,
    inputRef,
    edit,
    insertInto,
    insertResult,
    addLineAfter,
    removeLine,
    moveLine,
    keyDown,
  }
}
