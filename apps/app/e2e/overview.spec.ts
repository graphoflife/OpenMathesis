import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

/** Solves the times-table problem on screen: "7 · 8" or "□ · 8 = 56". */
async function solveProduct(page: Page) {
  const prompt = page.locator('[data-prompt]')
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  const text = await prompt.innerText()
  const [a = 0, b = 0] = (text.match(/\d+/g) ?? []).map(Number)
  await page.keyboard.type(String(text.includes('□') ? b / a : a * b))
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  await page.keyboard.press('Enter')
}

// PLAN.md section 12: levels with icon and word; later topics are "later", never failed.
test('the subject overview lists topics by area with a school-year filter', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.locator('[data-subject="math"]').click()

  // A new profile is asked to start practising first.
  await expect(page.locator('[data-overview-calibrate]')).toBeVisible()
  const numbers = page.locator('[data-area="numbers"]')
  await expect(numbers.locator('[data-topic="num.times-tables"]')).toContainText(
    'Noch nicht begonnen',
  )
  // Up to the student's year only: powers (years 7–8) are hidden until "All years".
  await expect(numbers.locator('[data-topic="pow.basics"]')).toHaveCount(0)
  await page.getByText('Alle Klassen').click()
  const powers = numbers.locator('[data-topic="pow.basics"]')
  await expect(powers).toContainText('Später')
  await expect(page.locator('[data-area="shape"]')).toContainText('kommen bald')
  // No percentages, points or ranks anywhere.
  await expect(page.getByText(/\d+ ?%|Punkte|Rang/)).toHaveCount(0)
  errors.expectNone()
})

test('practice changes the levels on the topic page and the home ring', async ({ page }) => {
  test.slow()
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  // The ring on the home tile: a track, and no fill yet.
  const ring = page.locator('[data-subject="math"] [role="img"] circle')
  await expect(ring).toHaveCount(1)
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-topic="num.times-tables"]').first().click()

  const row = page.locator('[data-skill-row="num.mul.facts"]')
  await expect(row.locator('[data-level]')).toHaveAttribute('data-level', 'notStarted')
  await row.locator('[data-skill="num.mul.facts"]').click()
  for (let i = 0; i < 10; i++) await solveProduct(page)
  const summary = page.locator('[data-session-summary]')
  await expect(summary).toBeVisible()
  await summary.getByRole('button', { name: 'Zurück zur Übersicht' }).click()

  // Back on the topic page: the skill moved on, and the details tell the attempts in plain words.
  await expect(page.locator('[data-topic-page]')).toBeVisible()
  await expect(row.locator('[data-level]')).not.toHaveAttribute('data-level', 'notStarted')
  await row.getByText('Mehr anzeigen').click()
  await expect(row.locator('dl')).toContainText('Aufgaben bearbeitet')

  await page.getByRole('button', { name: 'Zurück' }).click()
  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(ring).toHaveCount(2)
  errors.expectNone()
})

test('a goal set on the topic page shows on the overview', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 6 })
  await page.goto('/#/topic/frac.add-sub')
  const goal = page.locator('[data-goal]')
  await goal.getByRole('button', { name: 'Ziel setzen' }).click()
  await goal.getByRole('button', { name: 'Ziel speichern' }).click()
  await expect(goal).toContainText('Sicher bis')
  await expect(goal).toContainText('Schon sicher: 0 von')

  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(
    page.locator('[data-topic="frac.add-sub"] [data-marker="goal"]').first(),
  ).toBeVisible()

  await page.goto('/#/topic/frac.add-sub')
  await goal.getByRole('button', { name: 'Ziel entfernen' }).click()
  await expect(goal.getByRole('button', { name: 'Ziel setzen' })).toBeVisible()
  errors.expectNone()
})

test('lessons can be read from the topic page', async ({ page }) => {
  await onboardStudent(page, { year: 6 })
  await page.goto('/#/topic/frac.add-sub')
  await page.locator('[data-lesson]').first().click()
  await expect(page.getByRole('heading', { level: 2 })).toBeVisible()
  await expect(page.locator('.katex').first()).toBeVisible()
  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(page.locator('[data-topic-page]')).toBeVisible()
})

test('the skill map links each skill to its topic', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 5 })
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-link="map"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lernkarte')
  await expect(page.getByRole('heading', { name: /Deine Klasse/ })).toBeVisible()
  expect(await page.locator('[data-map-skill]').count()).toBeGreaterThan(10)
  await page.locator('[data-map-skill="num.lcm"]').click()
  await expect(page.locator('[data-topic-page="num.multiples-divisors"]')).toBeVisible()
  errors.expectNone()
})

// PLAN.md 8.7: the traits in plain words, and the student's own choice of challenge.
test('"How I learn" changes the challenge and keeps it', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 5 })
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-link="how-i-learn"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('So lerne ich')
  await expect(page.locator('[data-target]')).toContainText('8 von 10')
  await page.getByText('Eher leicht').click()
  await expect(page.locator('[data-target]')).toContainText('9 von 10')
  await page.reload()
  await expect(page.locator('[data-target]')).toContainText('9 von 10')
  await expect(page.getByText('Noch nichts.')).toBeVisible()
  errors.expectNone()
})
