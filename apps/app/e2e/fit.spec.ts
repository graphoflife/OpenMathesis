import { expect, test } from '@playwright/test'
import { onboardStudent } from './helpers.ts'

/**
 * Every problem fits on one screen on every phone, with the browser's bars
 * taking their share (heights below are the visible area, not the screen).
 */
const SCREENS = [
  { name: 'small old phone', width: 320, height: 480 },
  { name: 'iPhone SE (1st) in Safari', width: 320, height: 460 },
  { name: 'iPhone SE in Safari', width: 375, height: 553 },
  { name: 'Android 360', width: 360, height: 560 },
  { name: 'iPhone 13 in Safari', width: 390, height: 664 },
  { name: 'Pixel 7 in Chrome', width: 412, height: 780 },
  { name: 'large phone', width: 430, height: 830 },
  { name: 'phone held sideways', width: 740, height: 360 },
]

const PROBLEMS = [
  'num.add1000.semi',
  'frac.add.unlike',
  'term.collect',
  'frac.number-line',
  'frac.of-quantity',
  'eq.system',
]

for (const screen of SCREENS) {
  test(`a problem fits on one screen: ${screen.name} (${screen.width}×${screen.height})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: screen.width, height: screen.height })
    await onboardStudent(page, { year: 6, skipTheory: false })
    for (const skill of PROBLEMS) {
      await page.goto(`/#/practice/${skill}`)
      // Straight to the problem: the theory pages come first for a new skill.
      const skip = page.locator('[data-theory-skip]')
      await skip.or(page.locator('[data-prompt]')).first().waitFor()
      if (await skip.isVisible()) await skip.click()
      await page.locator('[data-prompt]').waitFor()
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
      const fit = await page.evaluate(() => {
        const prompt = document.querySelector('[data-prompt]')!
        const stage = prompt.parentElement!
        const problem = stage.parentElement!
        const check = [...document.querySelectorAll('button')].find((b) =>
          b.textContent?.includes('Prüfen'),
        )!
        return {
          prompt: stage.scrollHeight - stage.clientHeight,
          page: problem.scrollHeight - problem.clientHeight,
          check: check.getBoundingClientRect().bottom - window.innerHeight,
        }
      })
      expect(fit.prompt, `${skill}: prompt hidden by ${fit.prompt}px`).toBeLessThanOrEqual(1)
      expect(fit.page, `${skill}: page too tall by ${fit.page}px`).toBeLessThanOrEqual(1)
      expect(fit.check, `${skill}: Check below the screen`).toBeLessThanOrEqual(0)
    }
  })
}
