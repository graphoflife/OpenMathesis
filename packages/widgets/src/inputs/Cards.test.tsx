import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkAnswer, type AnswerInput as Draft } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { PICTURE_NAMES } from '@openmathesis/pictures'
import { bundledPictures, pictureUrl } from '../pictures/pictureUrl.ts'
import { AnswerInput, penSupports } from './AnswerInput.tsx'
import { emptyDraft, isDraftReady } from './draft.ts'
import { keypadFor } from './keys.ts'

afterEach(cleanup)

function setup(spec: InputSpec) {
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
        onSubmit={vi.fn()}
        pen={{ mode: 'keys', onMode: vi.fn(), personal: [] as never, terms: true }}
      />
    )
  }
  render(<Harness />)
  return { draft: () => latest }
}

const SORT: InputSpec = {
  kind: 'sort',
  items: [
    { label: 'Karotte', picture: 'carrot' },
    { label: 'Apfel', picture: 'apple' },
    { label: 'Kartoffel', picture: 'potato' },
  ],
  groups: [{ label: 'Im Boden' }, { label: 'Am Baum', picture: 'tree' }],
}

const ORDER: InputSpec = {
  kind: 'order',
  items: [
    { label: 'Huhn', picture: 'hen' },
    { label: 'Ei', picture: 'egg' },
    { label: 'Küken', picture: 'chick' },
  ],
}

describe('pictures', () => {
  it('bundles a file for every name of the set, and nothing else', () => {
    expect([...bundledPictures()].sort()).toEqual([...PICTURE_NAMES].sort())
    expect(pictureUrl('cow')).toMatch(/cow.*\.svg|^data:image\/svg/)
    expect(pictureUrl('unicorn')).toBeUndefined()
  })
})

describe('tap-only inputs', () => {
  it('have no keypad and no pen', () => {
    for (const spec of [SORT, ORDER]) {
      expect(keypadFor(spec, 'en')).toEqual([])
      expect(penSupports(spec, true)).toBe(false)
    }
    expect(emptyDraft(SORT)).toEqual({ kind: 'sort', groups: [null, null, null] })
    expect(isDraftReady({ kind: 'sort', groups: [null, null, null] })).toBe(false)
    expect(isDraftReady({ kind: 'sort', groups: [0, null, null] })).toBe(true)
    expect(isDraftReady({ kind: 'order', order: [] })).toBe(false)
  })

  it('show picture options with the label as the name', () => {
    const { draft } = setup({
      kind: 'choice',
      options: ['Kuh', 'Huhn', 'Biene'],
      pictures: ['cow', 'hen', 'bee'],
    })
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
    expect(radios[0]!.querySelector('img[data-picture="cow"]')?.getAttribute('alt')).toBe('')
    fireEvent.click(screen.getByRole('radio', { name: 'Huhn' }))
    expect(draft()).toEqual({ kind: 'choice', index: 1 })
    expect(screen.queryByText('Stift')).toBeNull()
  })

  it('hide the labels of picture-only options but keep them as names', () => {
    const { draft } = setup({
      kind: 'choice',
      options: ['Kuh', 'Huhn', 'Biene'],
      pictures: ['cow', 'hen', 'bee'],
      pictureOnly: true,
    })
    const hen = screen.getByRole('radio', { name: 'Huhn' })
    expect(within(hen).getByText('Huhn').closest('.visually-hidden')).not.toBeNull()
    fireEvent.click(hen)
    expect(draft()).toEqual({ kind: 'choice', index: 1 })
  })

  it('sort a card by tapping it, then its group; a placed card comes back on a tap', () => {
    const { draft } = setup(SORT)
    const pool = screen.getByRole('group', { name: 'Karten zum Einordnen' })
    fireEvent.click(within(pool).getByRole('button', { name: 'Karotte' }))
    expect(within(pool).getByRole('button', { name: 'Karotte' }).getAttribute('aria-pressed')).toBe(
      'true',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Hierhin legen: Im Boden' }))
    expect(draft()).toEqual({ kind: 'sort', groups: [0, null, null] })
    // A group tap without a selected card does nothing.
    fireEvent.click(screen.getByRole('button', { name: 'Hierhin legen: Am Baum' }))
    expect(draft()).toEqual({ kind: 'sort', groups: [0, null, null] })
    fireEvent.click(within(pool).getByRole('button', { name: 'Apfel' }))
    fireEvent.click(screen.getByRole('button', { name: 'Hierhin legen: Im Boden' }))
    fireEvent.click(within(pool).getByRole('button', { name: 'Kartoffel' }))
    fireEvent.click(screen.getByRole('button', { name: 'Hierhin legen: Im Boden' }))
    expect(checkAnswer({ kind: 'sort', groups: [0, 1, 0] }, draft())).toEqual({ verdict: 'wrong' })
    // Move the apple: take it back, then tap the tree.
    fireEvent.click(screen.getByRole('button', { name: /^Apfel ?, zurücknehmen$/ }))
    expect(draft()).toEqual({ kind: 'sort', groups: [0, null, 0] })
    expect(checkAnswer({ kind: 'sort', groups: [0, 1, 0] }, draft())).toEqual({
      verdict: 'wrongForm',
      issue: 'incomplete',
    })
    fireEvent.click(screen.getByRole('button', { name: 'Hierhin legen: Am Baum' }))
    expect(draft()).toEqual({ kind: 'sort', groups: [0, 1, 0] })
    expect(checkAnswer({ kind: 'sort', groups: [0, 1, 0] }, draft())).toEqual({
      verdict: 'correct',
    })
  })

  it('order cards into numbered slots and take one back', () => {
    const { draft } = setup(ORDER)
    const pool = screen.getByRole('group', { name: 'Karten zum Ordnen' })
    expect(screen.getAllByText(/Platz \d, leer/)).toHaveLength(3)
    fireEvent.click(within(pool).getByRole('button', { name: 'Ei' }))
    fireEvent.click(within(pool).getByRole('button', { name: 'Huhn' }))
    expect(draft()).toEqual({ kind: 'order', order: [1, 0] })
    fireEvent.click(screen.getByRole('button', { name: /^Platz 2: Huhn ?, zurücknehmen$/ }))
    expect(draft()).toEqual({ kind: 'order', order: [1] })
    fireEvent.click(within(pool).getByRole('button', { name: 'Küken' }))
    fireEvent.click(within(pool).getByRole('button', { name: 'Huhn' }))
    expect(draft()).toEqual({ kind: 'order', order: [1, 2, 0] })
    expect(within(pool).queryAllByRole('button')).toHaveLength(0)
    expect(checkAnswer({ kind: 'order', order: [1, 2, 0] }, draft())).toEqual({
      verdict: 'correct',
    })
  })
})
