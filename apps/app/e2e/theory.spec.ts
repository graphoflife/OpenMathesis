import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

// The theory comes first (PLAN.md 7.6): one page per screen, then the practice.
test('practising a new skill starts with its theory, one page per screen', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 6, skipTheory: false })
  await page.goto('/#/practice/frac.add.unlike')

  const deck = page.locator('[data-theory="first"]')
  await expect(deck.getByRole('heading', { level: 1 })).toHaveText('Ungleichnamige Brüche addieren')
  await expect(page.locator('[data-prompt]')).toHaveCount(0)

  // "Weiter" stays on the same spot on every page.
  const next = deck.locator('[data-theory-next]')
  const spot = (await next.boundingBox())!
  await next.click()
  await expect(deck.locator('[data-theory-page="1"]')).toBeVisible()
  const again = (await next.boundingBox())!
  expect(Math.abs(again.x - spot.x)).toBeLessThan(2)
  expect(Math.abs(again.y - spot.y)).toBeLessThan(2)

  // The arrow keys turn the pages too; back to the cover and forward again.
  await page.keyboard.press('ArrowLeft')
  await expect(deck.locator('[data-theory-page="0"]')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(deck.locator('[data-theory-page="1"]')).toBeVisible()

  // The page fits the screen: nothing sticks out to the side.
  const wide = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(wide).toBe(false)

  // To the last page; its button starts the practice.
  const done = deck.getByRole('button', { name: 'Jetzt üben' })
  const body = deck.locator('[data-theory-page]')
  for (let i = 0; i < 20 && (await done.count()) === 0; i++) {
    const at = (await body.getAttribute('data-theory-page'))!
    await next.click()
    await expect(body).not.toHaveAttribute('data-theory-page', at)
  }
  await expect(next).toContainText('Jetzt üben')
  await next.click()
  await expect(deck).toHaveCount(0)
  await expect(page.locator('[data-prompt]')).toBeVisible()
  errors.expectNone()
})

test('the theory can be skipped straight away', async ({ page }) => {
  await onboardStudent(page, { year: 6, skipTheory: false })
  await page.goto('/#/practice/frac.add.unlike')
  await page.locator('[data-theory="first"] [data-theory-skip]').click()
  await expect(page.locator('[data-prompt]')).toBeVisible()
})

// PLAN.md 18 B, problem first as in Brilliant: from zero, a new skill opens with an easy item to
// try (not scored), then that item step by step and the lesson, then a guided first item.
for (const { subject, year, heading } of [
  { subject: 'math', year: 3, heading: 'Mathematik' },
  { subject: 'nl', year: 16, heading: 'Niederländisch' },
]) {
  test(`from zero in ${subject}: try first, then the steps and the lesson, then a guided item`, async ({
    page,
  }) => {
    const errors = watchErrors(page)
    await onboardStudent(page, { year, skipTheory: false })
    await page.locator(`[data-subject="${subject}"]`).click()
    await page.locator('[data-start]').click()
    await page.locator('[data-calibration-intro] [data-from-zero]').click()

    const attempt = page.locator('[data-lesson-try]')
    await expect(attempt).toContainText('Probier es zuerst')
    await expect(attempt.locator('[data-prompt]')).toBeVisible()
    // Not knowing it yet is fine: straight on to how it works.
    await attempt.locator('[data-skip]').click()

    const deck = page.locator('[data-theory="new"]')
    await expect(deck).toBeVisible()
    // Read to the end: the item tried, worked out, then the lesson's pages.
    const next = deck.locator('[data-theory-next]')
    const body = deck.locator('[data-theory-page]')
    for (let i = 0; i < 20 && (await deck.count()) > 0; i++) {
      const at = await body.getAttribute('data-theory-page')
      await next.click()
      if ((await deck.count()) > 0) await expect(body).not.toHaveAttribute('data-theory-page', at!)
    }
    await expect(deck).toHaveCount(0)

    // The first item counts: after a lesson read to the end it comes with its first hint or step
    // already open (a picture card has none to open).
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expect(page.locator('[data-prompt]')).toBeVisible()
    if (subject === 'math') await expect(page.locator('[data-help]')).toBeVisible()
    errors.expectNone()
  })
}
