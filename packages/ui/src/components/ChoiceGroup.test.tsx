import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ChoiceGroup } from './ChoiceGroup.tsx'

afterEach(cleanup)

describe('ChoiceGroup', () => {
  it('exposes a labelled radio group and reports the chosen value', async () => {
    const onChange = vi.fn()
    render(
      <ChoiceGroup
        label="Theme"
        value="light"
        onChange={onChange}
        choices={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
        ]}
      />,
    )
    expect(screen.getByRole('group', { name: 'Theme' })).toBeTruthy()
    expect(screen.getByRole('radio', { name: 'Light' })).toHaveProperty('checked', true)
    await userEvent.click(screen.getByText('Dark'))
    expect(onChange).toHaveBeenCalledWith('dark')
  })

  it('names colour swatches through their aria label', () => {
    render(
      <ChoiceGroup
        label="Colour"
        layout="swatches"
        value="a"
        onChange={() => {}}
        choices={[{ value: 'a', label: '', ariaLabel: 'Blue', swatch: '#3e63dd' }]}
      />,
    )
    expect(screen.getByRole('radio', { name: 'Blue' })).toBeTruthy()
  })
})
