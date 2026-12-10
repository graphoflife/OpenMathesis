import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { LANGUAGE_BUTTON, onboardStudent, PROTOTYPES, TEACHER_ROLE } from './helpers.ts'

/**
 * Phase 10 accessibility audit, automated part: axe-core's WCAG 2.2 A and AA
 * rules on the main screens, in light and dark. What axe cannot judge (screen
 * reader wording, focus order in a task, the pen) is in
 * docs/architecture/accessibility.md.
 */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function audit(page: Page, label: string) {
  // Animations finished, so colours are measured at rest.
  await page.waitForTimeout(400)
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze()
  const found = violations.map(
    (v) =>
      `${label}: ${v.id} (${v.impact}) ${v.help}\n` +
      v.nodes
        .slice(0, 4)
        .map((n) => `    ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1] ?? ''}`)
        .join('\n'),
  )
  expect.soft(found, found.join('\n')).toEqual([])
}

const STUDENT_SCREENS: [string, string, string][] = [
  ['home', '/', 'h1'],
  ['subject', '/#/subject/math', 'h1'],
  ['topic', '/#/topic/frac.add-sub', 'h1'],
  ['map', '/#/map/math', 'h1'],
  ['how-i-learn', '/#/how-i-learn', 'h1'],
  ['rechenblatt', '/#/rechenblatt', 'h1'],
  ['settings', '/#/settings', 'h1'],
  ['privacy', '/#/privacy', 'h1'],
  ['themes', '/#/themes', 'h1'],
  ['packs', '/#/packs', 'h1'],
  ['export', '/#/export', 'h1'],
  ['uses', '/#/uses/math', 'h1'],
  ['summary', '/#/topic/frac.add-sub/summary', 'h1'],
  ...(PROTOTYPES
    ? [['world', '/#/world', '[data-world-map]'] satisfies [string, string, string]]
    : []),
]

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`${scheme}`, () => {
    test.use({ colorScheme: scheme, reducedMotion: 'reduce' })

    test(`onboarding meets WCAG 2.2 AA (${scheme})`, async ({ page }) => {
      await page.goto('/')
      await expect(page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] })).toBeVisible()
      await audit(page, 'language')
      await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
      await audit(page, 'role')
    })

    test(`student screens meet WCAG 2.2 AA (${scheme})`, async ({ page }) => {
      test.setTimeout(120_000)
      await onboardStudent(page, { year: 6 })
      for (const [label, url, ready] of STUDENT_SCREENS) {
        await page.goto(url)
        await page.locator(ready).first().waitFor()
        await audit(page, label)
      }
    })

    test(`a practice problem, its feedback and a lesson meet WCAG 2.2 AA (${scheme})`, async ({
      page,
    }) => {
      await onboardStudent(page, { year: 4, skipTheory: false })
      await page.goto('/#/practice/num.add1000.semi')
      const skip = page.locator('[data-theory-skip]')
      await skip.or(page.locator('[data-prompt]')).first().waitFor()
      if (await skip.isVisible()) {
        await audit(page, 'theory')
        await skip.click()
      }
      await page.locator('[data-prompt]').waitFor()
      await audit(page, 'problem')
      await page.keyboard.type('1')
      await page.getByRole('button', { name: 'Prüfen' }).click()
      await page.waitForTimeout(300)
      await audit(page, 'feedback')
    })

    test(`teacher screens meet WCAG 2.2 AA (${scheme})`, async ({ page }) => {
      await page.goto('/')
      await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
      await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
      await page.locator('h1').first().waitFor()
      await audit(page, 'teacher home')
      await page.goto('/#/classes')
      await page.locator('[data-class-name]').fill('5b')
      await page.locator('[data-create-class]').click()
      await audit(page, 'classes')
      const screens: [string, string][] = [
        ['exam', '/#/exam'],
        ['playlists', '/#/playlists'],
      ]
      for (const [label, url] of screens) {
        await page.goto(url)
        await page.locator('h1').first().waitFor()
        await audit(page, label)
      }
    })
  })
}
