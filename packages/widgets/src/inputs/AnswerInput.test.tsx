import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { AnswerInput as Draft, Locale } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { AnswerInput } from './AnswerInput.tsx'
import { emptyDraft, isDraftReady } from './draft.ts'
import { keypadFor } from './keys.ts'

afterEach(cleanup)

/** Renders an input with its own draft state; returns the latest draft. */
function setup(spec: InputSpec, locale: Locale = 'de-CH', onSubmit = vi.fn()) {
  let latest: Draft = emptyDraft(spec)
  function Harness() {
    const [draft, setDraft] = useState(latest)
    return (
      <AnswerInput
        spec={spec}
        locale={locale}
        value={draft}
        onChange={(d) => {
          latest = d
          setDraft(d)
        }}
        onSubmit={onSubmit}
      />
    )
  }
  render(<Harness />)
  return { draft: () => latest, onSubmit }
}

const tap = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

describe('drafts', () => {
  it('start empty and are ready when the required boxes are filled', () => {
    expect(emptyDraft({ kind: 'fraction', mixed: true })).toEqual({
      kind: 'fraction',
      whole: '',
      num: '',
      den: '',
    })
    expect(isDraftReady({ kind: 'fraction', whole: '', num: '3', den: '4' })).toBe(true)
    expect(isDraftReady({ kind: 'quotientRemainder', quotient: '3', remainder: '' })).toBe(false)
    expect(isDraftReady({ kind: 'choice', index: -1 })).toBe(false)
  })
})

describe('keypads', () => {
  it('add the decimal separator of the locale', () => {
    const sep = (locale: Locale) => keypadFor({ kind: 'number', keypad: 'decimal' }, locale)[3]?.[0]
    expect(sep('de-CH')).toMatchObject({ text: '.' })
    expect(sep('fr-CH')).toMatchObject({ text: ',' })
  })

  it('offer the variables of an expression', () => {
    const keys = keypadFor({ kind: 'expression', variables: ['a', 'b'] }, 'en').flat()
    expect(keys.some((k) => k?.kind === 'insert' && k.text === 'a')).toBe(true)
    expect(keys.some((k) => k?.kind === 'insert' && k.text === 'b')).toBe(true)
  })

  it('are not shown for choices', () => {
    expect(keypadFor({ kind: 'choice', options: ['1', '2'] }, 'en')).toEqual([])
  })
})

describe('AnswerInput', () => {
  it('types digits from the keypad and deletes them', () => {
    const { draft } = setup({ kind: 'number' })
    tap('1')
    tap('3')
    expect(draft()).toEqual({ kind: 'text', text: '13' })
    tap('Löschen')
    expect(draft()).toEqual({ kind: 'text', text: '1' })
  })

  it('keeps only characters that fit the box from the keyboard', () => {
    const { draft } = setup({ kind: 'number' })
    fireEvent.change(screen.getByLabelText('Antwort'), { target: { value: '1a2' } })
    expect(draft()).toEqual({ kind: 'text', text: '12' })
  })

  it('shows the labels before and after the box', () => {
    setup({ kind: 'number', keypad: 'decimal', after: 'Fr.' })
    expect(screen.getByText('Fr.')).toBeTruthy()
  })

  it('types into the box that has the focus', () => {
    const { draft } = setup({ kind: 'fraction' })
    fireEvent.focus(screen.getByLabelText('Nenner'))
    tap('4')
    expect(draft()).toEqual({ kind: 'fraction', num: '', den: '4' })
  })

  it('submits with Enter only when complete, else moves to the empty box', () => {
    const { onSubmit } = setup({ kind: 'quotientRemainder' })
    const quotient = screen.getByLabelText('Ergebnis')
    fireEvent.change(quotient, { target: { value: '3' } })
    fireEvent.keyDown(quotient, { key: 'Enter' })
    expect(onSubmit).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(screen.getByLabelText('Rest'))
    fireEvent.change(screen.getByLabelText('Rest'), { target: { value: '2' } })
    fireEvent.keyDown(screen.getByLabelText('Rest'), { key: 'Enter' })
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it('names the boxes and the remainder word in the locale', () => {
    setup({ kind: 'quotientRemainder' }, 'fr-CH')
    expect(screen.getByLabelText('Quotient')).toBeTruthy()
    expect(screen.getByText('reste')).toBeTruthy()
  })

  it('lets the student choose an option with the arrow keys', () => {
    const { draft } = setup({ kind: 'choice', options: ['$1$', '$2$', '$3$'] })
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
    fireEvent.click(radios[0]!)
    fireEvent.keyDown(radios[0]!, { key: 'ArrowDown' })
    expect(draft()).toEqual({ kind: 'choice', index: 1 })
    expect(radios[1]!.getAttribute('aria-checked')).toBe('true')
  })
})
