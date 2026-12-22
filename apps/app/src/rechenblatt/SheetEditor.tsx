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
import { useId, useMemo } from 'react'
import { E, R } from '@openmathesis/core'
import { speakMath } from '@openmathesis/pack-sdk'
import { cx, IconButton } from '@openmathesis/ui'
import { INPUT_LABELS, RichText } from '@openmathesis/widgets'
import { motionReduced } from '../appearance.ts'
import type { SheetLine } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { describeResult, variableLatex } from './display.ts'
import { FunctionView, ParamSlider } from './FunctionView.tsx'
import { evaluateSheet, type LineResult, type StoredVariable } from './evaluate.ts'
import { keepFocus, ResultBox } from './ResultBox.tsx'
import { useLineEditor } from './useLineEditor.ts'
import styles from './Rechenblatt.module.css'

/** A line that only stores a number (`a = 2`, `k = -0,5`): it gets a slider. */
const PLAIN_ASSIGN = /^\s*[a-zA-Z]\s*=\s*[-−]?\d+([.,]\d+)?\s*$/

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
  const editor = useLineEditor(lines, onChange)
  const { current, typing, typed, edit, insertInto } = editor

  const { results, variables } = useMemo(() => evaluateSheet(lines.map((l) => l.text)), [lines])
  const views = useMemo(
    () => results.map((r) => describeResult(r, locale, t)),
    [results, locale, t],
  )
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
              ref={editor.rowRef(line.id)}
              className={cx(styles.line, isCurrent && styles.current)}
              data-line={index}
            >
              <span className={styles.lineNo} aria-hidden="true">
                {index + 1}
              </span>
              <input
                ref={editor.inputRef(line.id)}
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
                onFocus={() => editor.setActive(line.id)}
                onSelect={(e) => editor.caretAt(line.id, e.currentTarget.selectionStart ?? 0)}
                onChange={(e) => edit(line.id, e.target.value, e.target.selectionStart)}
                onKeyDown={(e) => editor.keyDown(e, index)}
                data-line-input
              />
              <ResultBox
                spokenId={resultId}
                view={shown}
                kind={results[index]?.kind ?? 'empty'}
                onInsert={(insert) => editor.insertResult(line.id, insert)}
              />
              {extra(line, results[index])}
              {isCurrent ? (
                <div className={styles.lineActions}>
                  <IconButton
                    label={t('rechenblatt.moveUp')}
                    icon={<ArrowUp aria-hidden="true" />}
                    disabled={index === 0}
                    onPointerDown={keepFocus}
                    onClick={() => editor.moveLine(index, -1)}
                    data-move-up
                  />
                  <IconButton
                    label={t('rechenblatt.moveDown')}
                    icon={<ArrowDown aria-hidden="true" />}
                    disabled={index === lines.length - 1}
                    onPointerDown={keepFocus}
                    onClick={() => editor.moveLine(index, 1)}
                    data-move-down
                  />
                  <IconButton
                    label={t('rechenblatt.deleteLine')}
                    icon={<Trash2 aria-hidden="true" />}
                    onPointerDown={keepFocus}
                    onClick={() => editor.removeLine(index)}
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
        onClick={() => editor.addLineAfter(lines.length - 1)}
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
