import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

/** The numbers in the problem text (KaTeX repeats them for screen readers, so take the first ones). */
async function promptNumbers(page: Page): Promise<number[]> {
  const text = await page.locator('[data-prompt]').innerText()
  return (text.match(/\d+/g) ?? []).map(Number)
}

async function answer(page: Page, value: number | string) {
  // The practice screen loads lazily; type only once the answer box has focus.
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  await page.keyboard.type(String(value))
  await page.keyboard.press('Enter')
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

test('a problem is checked, retried, explained and followed by a similar one', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.locator('[data-subject="math"]').click()
  await expect(page.getByRole('heading', { name: 'Üben' })).toBeVisible()
  await page.locator('[data-skill="num.mul.facts"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Einmaleins')

  // Right at the first try.
  const [a = 0, b = 0] = await promptNumbers(page)
  await answer(page, a * b)
  await expect(page.locator('[data-feedback="correct"]')).toHaveText('Richtig!')
  await page.getByRole('button', { name: 'Weiter' }).click()

  // Wrong twice: a second chance, then the worked solution and a similar problem.
  const [c = 0, d = 0] = await promptNumbers(page)
  await answer(page, c * d + 1)
  await expect(page.locator('[data-feedback="retry"]')).toContainText('Versuch es noch einmal')
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="reveal"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Lösungsweg' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ähnliche Aufgabe' })).toBeVisible()
  await page.getByRole('button', { name: 'Ähnliche Aufgabe' }).click()
  await expect(page.locator('[data-feedback]')).toHaveCount(0)
  errors.expectNone()
})

test('hints come one at a time, then the steps', async ({ page }) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.lcm')
  await page.getByRole('button', { name: 'Wie geht das?' }).click()
  const help = page.getByRole('region', { name: 'Wie geht das?' })
  await expect(help.locator('p')).toHaveCount(1)
  await help.getByRole('button', { name: 'Lösungsweg zeigen' }).click()
  await expect(help.locator('ol > li')).toHaveCount(1)
  await help.getByRole('button', { name: 'Alle Schritte' }).click()
  expect(await help.locator('ol > li').count()).toBeGreaterThan(1)
})

// PLAN.md 7.3: the lcm step of 1/4 + 1/6 opens by itself until the lcm is known.
test('a sub-step opens by itself until its skill is known', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 6 })

  const lcmStep = page.locator('[data-sub-skill="num.lcm"]')
  const openLessonExample = async () => {
    await page.evaluate(() => (location.hash = '#/practice/frac.add.unlike'))
    await page.getByRole('button', { name: 'Erklärung' }).click()
    await page.getByRole('button', { name: 'Weiter' }).click()
    await expect(page.getByText('Beispiel', { exact: true })).toBeVisible()
  }

  await openLessonExample()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('[data-sub-skill="frac.expand"]').first()).toHaveAttribute(
    'aria-expanded',
    'true',
  )

  // Three lcm problems right at the first try (hash navigation keeps the in-memory records).
  await page.evaluate(() => (location.hash = '#/practice/num.lcm'))
  for (let i = 0; i < 3; i++) {
    const numbers = await promptNumbers(page)
    await answer(
      page,
      numbers.slice(0, 2).reduce((x, y) => (x * y) / gcd(x, y)),
    )
    await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
    await page.getByRole('button', { name: 'Weiter' }).click()
  }

  await openLessonExample()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('[data-sub-skill="frac.expand"]').first()).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  // The student can still open it.
  await lcmStep.click()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'true')
  errors.expectNone()
})

test('a round ends after ten problems without a score', async ({ page }) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.mul.facts')
  for (let i = 0; i < 10; i++) {
    // Not solving is fine: two tries, then the solution, then on.
    await answer(page, 0)
    await page.keyboard.press('Enter')
    await page.getByRole('button', { name: 'Weiter' }).click()
  }
  await expect(page.getByRole('heading', { name: 'Runde geschafft!' })).toBeVisible()
  await expect(page.getByText(/\d+ ?%|Punkte/)).toHaveCount(0)
  await page.getByRole('button', { name: 'Noch eine Runde' }).click()
  await expect(page.locator('[data-prompt]')).toBeVisible()
})
