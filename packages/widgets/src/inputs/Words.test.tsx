import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkAnswer, type AnswerInput as Draft, type AnswerSpec } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { AnswerInput, penSupports } from './AnswerInput.tsx'
import { emptyDraft, isDraftReady } from './draft.ts'
import { keypadFor } from './keys.ts'
import { accentKeys } from './Words.tsx'

afterEach(cleanup)

function setup(spec: InputSpec, onSubmit = vi.fn()) {
  let latest: Draft = emptyDraft(spec)
  function Harness() {
    const [draft, setDraft] = useState(latest)
    return (
      <AnswerInput
        spec={spec}
        locale="de-CH"
        value={draft}
        onChange={(d) => {
          latest = d
          setDraft(d)
        }}
        onSubmit={onSubmit}
        pen={{ mode: 'keys', onMode: vi.fn(), personal: [] as never, terms: true }}
      />
    )
  }
  render(<Harness />)
  return { draft: () => latest }
}

const TEXT: InputSpec = { kind: 'text', lang: 'nl-NL' }
const TILES: InputSpec = {
  kind: 'tiles',
  tiles: ['woon', 'in', 'Utrecht', 'Ik', 'wohne', 'in'],
  lang: 'nl-NL',
}

describe('text input (typed words)', () => {
  it('is one field in the language, without the device fixing the answer', () => {
    setup(TEXT)
    const field = screen.getByRole('textbox', { name: 'Antwort' })
    expect(field.getAttribute('lang')).toBe('nl-NL')
    expect(field.getAttribute('autocapitalize')).toBe('off')
    expect(field.getAttribute('autocorrect')).toBe('off')
    expect(field.getAttribute('spellcheck')).toBe('false')
    expect(field.getAttribute('inputmode')).toBeNull()
  })

  it('has keys for the accented letters of Dutch, typed at the caret', () => {
    const { draft } = setup(TEXT)
    const field = screen.getByRole<HTMLInputElement>('textbox', { name: 'Antwort' })
    fireEvent.change(field, { target: { value: 'ideen' } })
    field.setSelectionRange(4, 4)
    const keys = within(screen.getByRole('group', { name: 'Buchstaben mit Akzent' }))
    fireEvent.click(keys.getByRole('button', { name: 'ë' }))
    expect(draft()).toEqual({ kind: 'text', text: 'ideeën' })
    expect(accentKeys('nl-NL')).toEqual(['ë', 'é', 'ï', 'ö'])
    expect(accentKeys('en-GB')).toEqual([])
  })

  it('checks on Enter once something is typed', () => {
    const submit = vi.fn()
    setup(TEXT, submit)
    const field = screen.getByRole('textbox', { name: 'Antwort' })
    fireEvent.keyDown(field, { key: 'Enter' })
    expect(submit).not.toHaveBeenCalled()
    fireEvent.change(field, { target: { value: 'het huis' } })
    fireEvent.keyDown(field, { key: 'Enter' })
    expect(submit).toHaveBeenCalledOnce()
  })

  it('has no keypad and no pen', () => {
    expect(keypadFor(TEXT, 'de-CH')).toEqual([])
    expect(penSupports(TEXT, true)).toBe(false)
    expect(isDraftReady({ kind: 'text', text: ' ' })).toBe(false)
  })
})

describe('tiles input (a sentence from word tiles)', () => {
  const answer: AnswerSpec = {
    kind: 'tiles',
    tiles: TILES.kind === 'tiles' ? TILES.tiles : [],
    accept: [['Ik', 'woon', 'in', 'Utrecht']],
  }

  it('appends a tapped tile and puts a tapped placed tile back', () => {
    const { draft } = setup(TILES)
    const pool = within(screen.getByRole('group', { name: 'Wörter' }))
    fireEvent.click(pool.getByRole('button', { name: 'Ik' }))
    fireEvent.click(pool.getByRole('button', { name: 'woon' }))
    expect(draft()).toEqual({ kind: 'tiles', order: [3, 0] })
    const line = within(screen.getByRole('list', { name: 'Dein Satz' }))
    fireEvent.click(line.getByRole('button', { name: /^Ik\b.*zurücknehmen/ }))
    expect(draft()).toEqual({ kind: 'tiles', order: [0] })
    // The tile is back in the pool.
    expect(pool.getByRole('button', { name: 'Ik' })).toBeTruthy()
  })

  it('builds a sentence the checker accepts, with either of two equal tiles', () => {
    const { draft } = setup(TILES)
    const pool = within(screen.getByRole('group', { name: 'Wörter' }))
    fireEvent.click(pool.getByRole('button', { name: 'Ik' }))
    fireEvent.click(pool.getByRole('button', { name: 'woon' }))
    // Two "in" tiles: tap the second one.
    fireEvent.click(pool.getAllByRole('button', { name: 'in' })[1]!)
    fireEvent.click(pool.getByRole('button', { name: 'Utrecht' }))
    expect(draft()).toEqual({ kind: 'tiles', order: [3, 0, 5, 2] })
    expect(checkAnswer(answer, draft())).toEqual({ verdict: 'correct' })
  })

  it('marks the words with their language and has no keypad or pen', () => {
    setup(TILES)
    const pool = screen.getByRole('group', { name: 'Wörter' })
    expect(pool.querySelector('[lang="nl-NL"]')?.textContent).toBe('woon')
    expect(keypadFor(TILES, 'de-CH')).toEqual([])
    expect(penSupports(TILES, true)).toBe(false)
    expect(isDraftReady(emptyDraft(TILES))).toBe(false)
  })
})
