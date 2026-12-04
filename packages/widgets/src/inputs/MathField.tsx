/**
 * A MathLive <math-field> for terms and equations (PLAN.md 9). MathLive is
 * loaded on first use, so it stays out of the start bundle. Its own virtual
 * keyboard, menu, sounds and font loading are off: our keypad drives it, and
 * the KaTeX fonts it needs come with the KaTeX stylesheet (RichText.tsx), so
 * nothing is fetched from the network.
 */
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import type { MathfieldElement } from 'mathlive'
import type { Key } from './keys.ts'
import styles from './inputs.module.css'

export interface MathFieldHandle {
  press(key: Key): void
  focus(): void
}

export interface MathFieldProps {
  value: string
  label: string
  onChange: (latex: string) => void
  onEnter: () => void
  disabled?: boolean
  autoFocus?: boolean
  ref?: Ref<MathFieldHandle>
}

let configured = false

export function MathField({
  value,
  label,
  onChange,
  onEnter,
  disabled,
  autoFocus,
  ref,
}: MathFieldProps) {
  const host = useRef<HTMLDivElement>(null)
  const field = useRef<MathfieldElement | null>(null)
  const latest = useRef({ onChange, onEnter, value, disabled, autoFocus, label })
  useEffect(() => {
    latest.current = { onChange, onEnter, value, disabled, autoFocus, label }
  })

  useEffect(() => {
    let cancelled = false
    void import('mathlive').then(({ MathfieldElement }) => {
      if (cancelled || !host.current) return
      if (!configured) {
        MathfieldElement.fontsDirectory = null
        MathfieldElement.soundsDirectory = null
        configured = true
      }
      const mf = new MathfieldElement()
      // Some options (the menu) can only be set once the element is in the page.
      host.current.appendChild(mf)
      mf.mathVirtualKeyboardPolicy = 'manual'
      mf.menuItems = []
      mf.smartFence = true
      mf.value = latest.current.value
      mf.readOnly = latest.current.disabled ?? false
      mf.setAttribute('aria-label', latest.current.label)
      mf.addEventListener('input', () => latest.current.onChange(mf.value))
      // Capture phase: MathLive handles Enter inside its shadow root and stops it there.
      mf.addEventListener(
        'keydown',
        (e) => {
          if (e.key !== 'Enter') return
          e.preventDefault()
          e.stopPropagation()
          latest.current.onEnter()
        },
        { capture: true },
      )
      field.current = mf
      if (latest.current.autoFocus) mf.focus()
    })
    return () => {
      cancelled = true
      field.current?.remove()
      field.current = null
    }
  }, [])

  // Outside changes (a new problem, a reset) replace the content.
  useEffect(() => {
    const mf = field.current
    if (mf && mf.value !== value) mf.value = value
  }, [value])

  useEffect(() => {
    if (field.current) field.current.readOnly = disabled ?? false
  }, [disabled])

  useEffect(() => {
    if (field.current) field.current.setAttribute('aria-label', label)
  }, [label])

  useImperativeHandle(
    ref,
    () => ({
      press(key) {
        const mf = field.current
        if (!mf) return
        mf.focus()
        if (key.kind === 'insert') mf.insert(key.latex, { selectionMode: 'placeholder' })
        else if (key.kind === 'delete') mf.executeCommand('deleteBackward')
        else if (key.kind === 'left') mf.executeCommand('moveToPreviousChar')
        else mf.executeCommand('moveToNextChar')
        latest.current.onChange(mf.value)
      },
      focus() {
        field.current?.focus()
      },
    }),
    [],
  )

  return <div ref={host} className={styles.mathHost} />
}
