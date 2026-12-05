import { readFile } from 'node:fs/promises'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

/** Draws strokes with the mouse; points are shares of the surface box. */
async function draw(page: Page, surface: Locator, strokes: [number, number][][]) {
  const box = await surface.boundingBox()
  if (!box) throw new Error('surface not visible')
  for (const [first, ...rest] of strokes) {
    if (!first) continue
    await page.mouse.move(box.x + first[0] * box.width, box.y + first[1] * box.height)
    await page.mouse.down()
    for (const [x, y] of rest) {
      await page.mouse.move(box.x + x * box.width, box.y + y * box.height, { steps: 8 })
    }
    await page.mouse.up()
  }
}

/** A vertical line between the guide lines: a "1". */
const one = (x: number): [number, number][] => [
  [x, 0.24],
  [x, 0.76],
]

async function practiceTimesTables(page: Page) {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.mul.facts')
  await expect(page.locator('[data-prompt]')).toBeVisible()
}

test('the Rechenblatt has a handwritten page that keeps its strokes', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.lcm')
  await page.locator('[data-rechenblatt-toggle]').click()
  const panel = page.locator('[data-rechenblatt-panel]')
  await panel.locator('[data-sheet-page="pen"]').click()
  const pad = panel.locator('[data-scratchpad]')
  const undo = pad.getByRole('button', { name: 'Rückgängig' })
  await expect(undo).toBeDisabled()
  await draw(page, pad.locator('canvas'), [
    [
      [0.2, 0.3],
      [0.5, 0.6],
      [0.7, 0.4],
    ],
  ])
  await expect(undo).toBeEnabled()
  // Closed and opened again: the handwriting is still there, on the page last used.
  await expect(panel).toHaveAttribute('data-saved', 'true')
  await page.locator('[data-rechenblatt-toggle]').click()
  await expect(panel).toHaveCount(0)
  await page.locator('[data-rechenblatt-toggle]').click()
  await expect(
    panel.locator('[data-scratchpad]').getByRole('button', { name: 'Rückgängig' }),
  ).toBeEnabled()
  errors.expectNone()
})

// PLAN.md 9: the reading is shown and confirmed; a misread never counts as a mistake.
test('a pen answer is read, and a misread is not counted', async ({ page }) => {
  const errors = watchErrors(page)
  await practiceTimesTables(page)
  await page.locator('[data-mode-switch="pen"]').click()
  const field = page.locator('[data-pen-field]').first()
  const canvas = field.locator('canvas')
  // The recognizer loads lazily; the surface is disabled until it is there.
  await expect(canvas).not.toHaveAttribute('data-disabled', '')
  // "11" is never the answer of a times-table problem here (products and factors up to 10).
  await draw(page, canvas, [one(0.3), one(0.6)])
  await expect(field.locator('[data-reading]')).toHaveAttribute('data-reading', '11')
  await page.getByRole('button', { name: 'Prüfen' }).click()

  await expect(page.locator('[data-feedback="confirmRead"]')).toContainText('11')
  await page.locator('[data-misread]').click()
  await expect(page.locator('[data-feedback="misread"]')).toBeVisible()

  // The keys are one tap away; they keep what the pen read, to edit it.
  await page.locator('[data-mode-switch="keys"]').click()
  const box = page.getByRole('textbox', { name: 'Antwort' })
  await expect(box).toHaveValue('11')
  const text = await page.locator('[data-prompt]').innerText()
  const [a = 0, b = 0] = (text.match(/\d+/g) ?? []).map(Number)
  await box.fill(String(text.includes('□') ? b / a : a * b))
  await box.press('Enter')
  // Right at the first counted try: no "try again" before it.
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  errors.expectNone()
})

test('pen settings and the sample collection', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page)
  await page.goto('/#/settings')
  await expect(page.getByRole('heading', { name: 'Antworten und Handschrift' })).toBeVisible()
  await page.locator('[data-ink-samples]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Schriftproben')
  await expect(page.locator('[data-samples-count]')).toHaveAttribute('data-samples-count', '0')

  await page.locator('[data-samples-start]').click()
  await expect(page.locator('[data-sample-prompt="0"]')).toBeVisible()
  const next = page.locator('[data-sample-next]')
  await expect(next).toBeDisabled()
  await draw(page, page.locator('[data-ink="sample"] canvas'), [one(0.5)])
  await next.click()
  await expect(page.locator('[data-sample-prompt="1"]')).toBeVisible()
  await page.getByRole('button', { name: 'Runde beenden' }).click()
  await expect(page.locator('[data-samples-count]')).toHaveAttribute('data-samples-count', '1')

  const download = page.waitForEvent('download')
  await page.locator('[data-samples-export]').click()
  const file = await download
  expect(file.suggestedFilename()).toMatch(/^openmathesis-ink-samples-\d{4}-\d{2}-\d{2}\.json$/)
  const path = await file.path()
  const json = JSON.parse(await readFile(path, 'utf8')) as { format: string; samples: unknown[] }
  expect(json.format).toBe('openmathesis-ink-samples')
  expect(json.samples).toHaveLength(1)
  errors.expectNone()
})
