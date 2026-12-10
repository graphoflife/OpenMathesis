/**
 * Screenshots of the key screens for design review (gate G1 and later gates).
 * Run with `pnpm screenshots` after `pnpm build`. Output goes to
 * docs/screenshots/<phase>/ at the repository root.
 */
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from '@playwright/test'
import {
  PROTOTYPES,
  LANGUAGE_BUTTON,
  STUDENT_ROLE,
  SUBMIT_PROFILE,
  TEACHER_ROLE,
  onboardStudent,
} from './helpers.ts'

const PHASE = 'phase-w1'
const OUT_DIR = fileURLToPath(new URL(`../../../docs/screenshots/${PHASE}/`, import.meta.url))

const VIEWPORTS = {
  desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  tablet: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1, hasTouch: true },
  phone: {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
  },
} as const

async function shot(page: Page, name: string) {
  // Let fonts and the entry transitions settle.
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(150)
  await page.screenshot({ path: `${OUT_DIR}${name}.png`, fullPage: true })
}

for (const [device, options] of Object.entries(VIEWPORTS)) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe(`${device} ${scheme}`, () => {
      test.use({ ...options, colorScheme: scheme, reducedMotion: 'reduce' })
      const prefix = `${device}-${scheme}`

      test('student screens', async ({ page }) => {
        await page.goto('/')
        await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).waitFor()
        await shot(page, `${prefix}-01-language`)

        await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
        await page.getByRole('button', { name: STUDENT_ROLE['de-CH'] }).waitFor()
        await shot(page, `${prefix}-02-role`)

        await page.getByRole('button', { name: STUDENT_ROLE['de-CH'] }).click()
        await page.getByRole('textbox').fill('Mia')
        await page.getByRole('group').first().getByRole('radio').nth(3).check({ force: true })
        await shot(page, `${prefix}-03-profile`)

        await page.getByRole('button', { name: SUBMIT_PROFILE['de-CH'] }).click()
        await page.getByRole('heading', { level: 1, name: /Mia/ }).waitFor()
        await shot(page, `${prefix}-04-home`)

        await page.locator('[data-subject="math"]').click()
        await page.getByRole('heading', { level: 1, name: 'Mathematik' }).waitFor()
        await shot(page, `${prefix}-05-math`)

        await page.getByRole('button', { name: 'Zurück' }).click()
        await page.locator('[data-subject="music"]').click()
        await page.getByText('Musik ist unterwegs').waitFor()
        await shot(page, `${prefix}-06-coming-soon`)

        await page.getByRole('button', { name: 'Zurück' }).click()
        await page.getByRole('button', { name: 'Einstellungen' }).click()
        await page.getByRole('heading', { level: 1, name: 'Einstellungen' }).waitFor()
        await shot(page, `${prefix}-07-settings`)
      })

      test('teacher home', async ({ page }) => {
        await page.goto('/')
        await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
        await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
        await page.getByRole('heading', { level: 1 }).waitFor()
        await shot(page, `${prefix}-08-teacher`)
      })

      test('practice screens', async ({ page }) => {
        await onboardStudent(page, { name: 'Mia', year: 7 })
        await page.goto('/#/practice/frac.add.unlike')
        await page.locator('[data-prompt]').waitFor()
        await shot(page, `${prefix}-09-problem`)

        await page.getByRole('button', { name: 'Wie geht das?' }).click()
        await page.getByRole('button', { name: 'Lösungsweg zeigen' }).click()
        await page.getByRole('button', { name: 'Alle Schritte' }).click()
        await shot(page, `${prefix}-10-steps`)

        await page.getByRole('button', { name: 'Erklärung' }).click()
        await shot(page, `${prefix}-11-lesson`)

        await page.goto('/#/practice/eq.linear')
        await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
        await page.keyboard.type('99')
        await page.keyboard.press('Enter')
        await page.locator('[data-feedback]').waitFor()
        await shot(page, `${prefix}-12-feedback`)

        await page.goto('/#/practice/term.collect')
        await page.locator('[data-prompt]').waitFor()
        await page.locator('math-field').click()
        await page.keyboard.type('3x+4')
        await shot(page, `${prefix}-13-expression`)
      })

      test('overview screens', async ({ page }) => {
        await onboardStudent(page, { name: 'Mia', year: 6 })
        await page.locator('[data-subject="math"]').click()
        await page.getByText('Alle Klassen').click()
        await shot(page, `${prefix}-14-overview`)

        await page.goto('/#/topic/frac.add-sub')
        await page.locator('[data-topic-page]').waitFor()
        await shot(page, `${prefix}-15-topic`)

        await page.goto('/#/map/math')
        await page.locator('[data-skill-map]').waitFor()
        await shot(page, `${prefix}-16-map`)

        await page.goto('/#/how-i-learn')
        await page.locator('[data-target]').waitFor()
        await shot(page, `${prefix}-17-how-i-learn`)
      })

      // Phase W1, gate GW: the village, the board of quests, a task in a place.
      test('world screens', async ({ page }) => {
        test.skip(!PROTOTYPES, 'the village world is switched off')
        await onboardStudent(page, { name: 'Mia', year: 2 })
        await page.goto('/#/world')
        await page.locator('[data-world-map]').waitFor()
        await page.waitForTimeout(300)
        await shot(page, `${prefix}-18-world`)
        await page.locator('[data-world-offers]').click()
        await page.locator('[data-world-offer]').first().waitFor()
        await shot(page, `${prefix}-19-world-offers`)
        await page.locator('[data-world-start]').first().click()
        await page.locator('[data-world-view="list"]').click()
        await page.locator('[data-world-goal]').click()
        await page.locator('[data-world-view="map"]').click()
        await page.waitForTimeout(300)
        await shot(page, `${prefix}-20-world-place`)
        await page.locator('[data-world-view="list"]').click()
        await page.locator('[data-world-target]').first().click()
        await page.locator('[data-asker]').first().waitFor()
        await shot(page, `${prefix}-21-world-task`)
      })
    })
  }
}

test.describe('home in every language', () => {
  test.use({ ...VIEWPORTS.tablet, colorScheme: 'light', reducedMotion: 'reduce' })
  for (const locale of Object.keys(LANGUAGE_BUTTON)) {
    test(locale, async ({ page }) => {
      // Year 8 shows the secondary-school subjects as well.
      await onboardStudent(page, { locale, name: 'Mia', year: 8 })
      await shot(page, `languages-tablet-home-${locale}`)
    })
  }
})
