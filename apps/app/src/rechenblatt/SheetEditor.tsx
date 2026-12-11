/**
 * The sheet itself (PLAN.md section 12): lines of arithmetic, terms and
 * equations, each showing its result as it is typed. Used on the full screen
 * and in the panel beside a problem.
 *
 * Keys: Enter makes a new line, Backspace on an empty line removes it, the
 * arrow keys go to the line above or below, Alt + arrow moves a line. A
 * result is a button: it inserts itself into the current line (or into a new
 * line below its own). Hints for lines that cannot be read wait for a pause in
 * typing; an unfinished line shows nothing. New results slide in, changed ones
 * cross-fade, moved lines glide (all off with reduced motion).
 */
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { E, R } from '@openmathesis/core'
import { speakMath } from '@openmathesis/pack-sdk'
import { cx, IconButton } from '@openmathesis/ui'
import { INPUT_LABELS, RichText } from '@openmathesis/widgets'
import { motionReduced } from '../appearance.ts'
import type { SheetLine } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { describeResult, variableLatex, type ResultView } from './display.ts'
import { FunctionView, ParamSlider } from './FunctionView.tsx'
import { evaluateSheet, type LineResult, type StoredVariable } from './evaluate.ts'
import { fadeIn, fadeOutAndRemove, moveFrom, slideIn } from './motion.ts'
import { newLine } from './useSheet.ts'
import styles from './Rechenblatt.module.css'

/** A line that only stores a number (`a = 2`, `k = -0,5`): it gets a slider. */
const PLAIN_ASSIGN = /^\s*[a-zA-Z]\s*=\s*[-−]?\d+([.,]\d+)?\s*$/

/** A pause in typing this long shows hints and announces the result. */
const QUIET_MS = 900

interface Focus {
  readonly id: string
  readonly caret: number
}

type Insert = NonNullable<ResultView['insert']>

/** Keys keep the focus in the line, so the caret and the phone keyboard stay. */
const keepFocus = (event: PointerEvent) => event.preventDefault()

export interface SheetEditorProps {
  lines: readonly SheetLine[]
  onChange: (lines: SheetLine[]) => void
  /** Accessible name of the sheet. */
  label: string
  /** Focus the last line when the sheet opens. */
  autoFocus?: boolean
}

export function SheetEditor({ lines, onChange, label, autoFocus = false }: SheetEditorProps) {
  const t = useT()
  const locale = useLocale()
  const baseId = useId()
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

  const { results, variables } = useMemo(() => evaluateSheet(lines.map((l) => l.text)), [lines])
  const views = useMemo(
    () => results.map((r) => describeResult(r, locale, t)),
    [results, locale, t],
  )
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

  const labels = INPUT_LABELS[locale]
  const symbols: { text: string; name?: string }[] = [
    { text: '·', name: labels.times },
    { text: ':', name: labels.divide },
    { text: '/', name: labels.fraction },
    { text: '^', name: labels.power },
    { text: '(', name: labels.open },
    { text: ')', name: labels.close },
    { text: '=' },
    { text: 'x' },
  ]

  /** Rechenblatt v2: a graph under a function line, a slider under `a = 2`. */
  const extra = (line: SheetLine, result: LineResult | undefined) => {
    if (result?.kind === 'function')
      return (
        <FunctionView
          expr={result.expr}
          locale={locale}
          label={views[lines.indexOf(line)]?.plain ?? ''}
        />
      )
    if (result?.kind === 'assign' && PLAIN_ASSIGN.test(line.text))
      return (
        <ParamSlider
          key={`${line.id}-${result.name}`}
          name={result.name}
          value={R.toNumber(result.value)}
          decimal={result.decimal}
          locale={locale}
          reduced={motionReduced()}
          onChange={(text) => edit(line.id, text, null)}
        />
      )
    return null
  }

  const typedIndex = lines.findIndex((l) => l.id === typed)
  const announcement = typing === undefined ? (views[typedIndex]?.spoken ?? '') : ''

  return (
    <section className={styles.sheet} aria-label={label} data-sheet-editor>
      <div className={styles.keys} role="group" aria-label={t('rechenblatt.symbols')}>
        {symbols.map((s) => (
          <button
            key={s.text}
            type="button"
            className={styles.key}
            aria-label={s.name}
            onPointerDown={keepFocus}
            onClick={() => current && insertInto(current, s.text)}
          >
            {s.text}
          </button>
        ))}
      </div>

      <ol role="list" className={styles.lines}>
        {lines.map((line, index) => {
          const view = views[index]
          // A hint waits until the typing pauses.
          const shown = view?.tone === 'hint' && typing === line.id ? undefined : view
          const isCurrent = line.id === current
          const resultId = `${baseId}-result-${line.id}`
          return (
            <li
              key={line.id}
              ref={(row) => {
                if (row) rows.current.set(line.id, row)
                else rows.current.delete(line.id)
              }}
              className={cx(styles.line, isCurrent && styles.current)}
              data-line={index}
            >
              <span className={styles.lineNo} aria-hidden="true">
                {index + 1}
              </span>
              <input
                ref={(input) => {
                  if (input) inputs.current.set(line.id, input)
                  else inputs.current.delete(line.id)
                }}
                className={styles.input}
                value={line.text}
                aria-label={t('rechenblatt.line', { count: index + 1 })}
                aria-describedby={resultId}
                placeholder={lines.length === 1 ? t('rechenblatt.placeholder') : undefined}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="enter"
                autoFocus={autoFocus && index === lines.length - 1}
                onFocus={() => setActive(line.id)}
                onSelect={(e) => carets.current.set(line.id, e.currentTarget.selectionStart ?? 0)}
                onChange={(e) => edit(line.id, e.target.value, e.target.selectionStart)}
                onKeyDown={(e) => keyDown(e, index)}
                data-line-input
              />
              <ResultBox
                spokenId={resultId}
                view={shown}
                kind={results[index]?.kind ?? 'empty'}
                onInsert={(insert) => insertResult(line.id, insert)}
              />
              {extra(line, results[index])}
              {isCurrent ? (
                <div className={styles.lineActions}>
                  <IconButton
                    label={t('rechenblatt.moveUp')}
                    icon={<ArrowUp aria-hidden="true" />}
                    disabled={index === 0}
                    onPointerDown={keepFocus}
                    onClick={() => moveLine(index, -1)}
                    data-move-up
                  />
                  <IconButton
                    label={t('rechenblatt.moveDown')}
                    icon={<ArrowDown aria-hidden="true" />}
                    disabled={index === lines.length - 1}
                    onPointerDown={keepFocus}
                    onClick={() => moveLine(index, 1)}
                    data-move-down
                  />
                  <IconButton
                    label={t('rechenblatt.deleteLine')}
                    icon={<Trash2 aria-hidden="true" />}
                    onPointerDown={keepFocus}
                    onClick={() => removeLine(index)}
                    data-delete-line
                  />
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>

      <button
        type="button"
        className={styles.addLine}
        onClick={() => addLineAfter(lines.length - 1)}
        data-add-line
      >
        <Plus aria-hidden="true" />
        {t('rechenblatt.addLine')}
      </button>

      {variables.length ? (
        <Variables
          variables={variables}
          titleId={`${baseId}-letters`}
          onInsert={(name) => current && insertInto(current, name)}
        />
      ) : null}

      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
    </section>
  )
}

/**
 * A line's result. The old content stays on top for a moment and fades out
 * while the new one fades in (a cross-fade); a first result slides in.
 */
function ResultBox({
  spokenId,
  view,
  kind,
  onInsert,
}: {
  spokenId: string
  view: ResultView | undefined
  kind: LineResult['kind']
  onInsert: (insert: Insert) => void
}) {
  const t = useT()
  const token = view ? [view.tone, view.text ?? '', view.label ?? '', ...view.math].join('\n') : ''
  const live = useRef<HTMLDivElement>(null)
  const ghosts = useRef<HTMLDivElement>(null)
  const last = useRef<{ token: string; node: Node | undefined } | undefined>(undefined)

  useLayoutEffect(() => {
    const before = last.current
    const content = live.current
    if (before && before.token !== token && !motionReduced()) {
      if (before.node instanceof Element && ghosts.current) {
        ghosts.current.append(before.node)
        fadeOutAndRemove(before.node)
      }
      if (token && content) (before.token ? fadeIn : slideIn)(content)
    }
    last.current = { token, node: token && content ? content.cloneNode(true) : undefined }
  }, [token])

  const visual = view ? (
    <span className={styles.visual} aria-hidden="true">
      {view.text ? <RichText text={view.text} className={styles.sentence} /> : null}
      {view.math.map((m, i) => (
        <RichText key={i} text={`$${m}$`} className={i === 0 ? styles.mathMain : styles.mathAlt} />
      ))}
      {view.label ? <span className={styles.label}>{view.label}</span> : null}
    </span>
  ) : null

  return (
    <div
      className={cx(styles.result, view && styles[view.tone])}
      data-result
      data-kind={view ? kind : 'none'}
      data-value={view?.plain ?? ''}
    >
      <div ref={ghosts} className={styles.ghosts} aria-hidden="true" inert />
      <div ref={live} className={styles.live}>
        {view?.insert ? (
          <button
            type="button"
            className={styles.resultButton}
            aria-label={t('rechenblatt.insert', { value: view.insert.text })}
            onPointerDown={keepFocus}
            onClick={() => view.insert && onInsert(view.insert)}
            data-insert
          >
            {visual}
          </button>
        ) : (
          visual
        )}
      </div>
      <span id={spokenId} className="visually-hidden">
        {view?.spoken ?? ''}
      </span>
    </div>
  )
}

/** The letters stored with `a = …`; a tap inserts the letter. */
function Variables({
  variables,
  titleId,
  onInsert,
}: {
  variables: readonly StoredVariable[]
  titleId: string
  onInsert: (name: string) => void
}) {
  const t = useT()
  const locale = useLocale()
  return (
    <section className={styles.variables} aria-labelledby={titleId} data-variables>
      <h3 id={titleId} className={styles.variablesTitle}>
        {t('rechenblatt.variables')}
      </h3>
      <ul role="list" className={styles.variableList}>
        {variables.map((v) => {
          const said = speakMath(E.eq(E.v(v.name), E.num(v.value)), locale)
          return (
            <li key={v.name}>
              <button
                type="button"
                className={styles.variable}
                aria-label={`${said}. ${t('rechenblatt.insertLetter', { variable: v.name })}`}
                onPointerDown={keepFocus}
                onClick={() => onInsert(v.name)}
                data-variable={v.name}
              >
                <RichText text={`$${variableLatex(v.name, v.value, v.decimal, locale)}$`} />
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
