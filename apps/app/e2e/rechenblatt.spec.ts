import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

test('a sheet shows results while typing and keeps them after a reload', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 7 })
  await page.locator('[data-link="rechenblatt"]').click()
  await expect(page.locator('[data-sheet-list]')).toBeVisible()
  await page.locator('[data-new-sheet]').click()

  // The sheet loads lazily; type only once its first line has focus.
  const lines = page.locator('[data-line-input]')
  await expect(lines.first()).toBeFocused()
  await page.keyboard.type('3/4 + 1/6')
  await expect(page.locator('[data-line="0"] [data-result]')).toHaveAttribute('data-value', '11/12')

  await page.keyboard.press('Enter')
  await expect(lines.nth(1)).toBeFocused()
  await page.keyboard.type('2x + 3 = 11')
  await expect(page.locator('[data-line="1"] [data-result]')).toHaveAttribute('data-value', 'x = 4')
  await expect(page.locator('[data-sheet][data-saved="true"]')).toBeVisible()

  await page.reload()
  await expect(lines).toHaveCount(2)
  await expect(lines.first()).toHaveValue('3/4 + 1/6')
  await expect(page.locator('[data-line="1"] [data-result]')).toHaveAttribute('data-value', 'x = 4')

  // The sheet is in the list of sheets.
  await page.locator('[data-all-sheets]').click()
  await expect(page.locator('[data-sheet-list] [data-sheet]')).toHaveCount(1)
  errors.expectNone()
})

test('the sheet beside a problem opens, keeps its lines and closes again', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 6 })
  await page.goto('/#/practice/num.lcm')
  const answer = page.getByRole('textbox', { name: 'Antwort' })
  await expect(answer).toBeFocused()

  const toggle = page.locator('[data-rechenblatt-toggle]')
  const panel = page.locator('[data-rechenblatt-panel]')
  await expect(panel).toHaveCount(0)
  await toggle.click()
  await expect(panel).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')

  await panel.locator('[data-line-input]').first().fill('1/2 + 1/6')
  await expect(panel.locator('[data-result]').first()).toHaveAttribute('data-value', '2/3')
  await expect(panel).toHaveAttribute('data-saved', 'true')

  await panel.getByRole('button', { name: 'Schliessen' }).click()
  await expect(panel).toHaveCount(0)
  await expect(toggle).toBeFocused()
  await expect(answer).toBeVisible()

  // The practice sheet keeps what was written.
  await toggle.click()
  await expect(panel.locator('[data-line-input]').first()).toHaveValue('1/2 + 1/6')
  errors.expectNone()
})

test('no sheet beside fact practice (times tables train recall)', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 3 })
  await page.goto('/#/practice/num.mul.facts')
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  await expect(page.locator('[data-rechenblatt-toggle]')).toHaveCount(0)
  errors.expectNone()
})

test('a function line draws its graph, and a slider on a letter moves it', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 8 })
  await page.locator('[data-link="rechenblatt"]').click()
  await page.locator('[data-new-sheet]').click()
  const lines = page.locator('[data-line-input]')
  await expect(lines.first()).toBeFocused()
  await page.keyboard.type('a = 2')
  await page.keyboard.press('Enter')
  await page.keyboard.type('y = a x + 1')

  const graph = page.locator('[data-line="1"] [data-graph]')
  await expect(graph).toBeVisible()
  const curve = graph.locator('[data-curve]')
  const before = await curve.getAttribute('d')

  // The value table: at x = 1 the value is a + 1 = 3.
  await graph.locator('[data-table-toggle]').click()
  await expect(graph.locator('[data-value-table] tr').nth(5)).toContainText('3')

  // The slider rewrites the line "a = …"; the graph follows.
  const slider = page.locator('[data-line="0"] [data-slider="a"] input')
  await slider.focus()
  await page.keyboard.press('ArrowRight')
  await expect(lines.first()).toHaveValue('a = 3')
  await expect(curve).not.toHaveAttribute('d', before!)
  await expect(graph.locator('[data-value-table] tr').nth(5)).toContainText('4')
  errors.expectNone()
})
