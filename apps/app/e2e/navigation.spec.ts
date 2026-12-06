import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

test('mathematics opens with a start button and the three areas', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page)
  await page.locator('[data-subject="math"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')
  await expect(page.getByText('Zahl und Variable')).toBeVisible()
  await expect(page.getByText('Form und Raum')).toBeVisible()

  // A new profile starts with calibration (PLAN.md 8.5).
  await page.getByRole('button', { name: 'Lernen', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Dein Niveau finden' })).toBeVisible()
  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')

  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mia')
  errors.expectNone()
})

test('a subject without content says it is coming and leads to mathematics', async ({ page }) => {
  await onboardStudent(page)
  await page.locator('[data-subject="music"]').click()
  await expect(page.getByText('Musik ist unterwegs')).toBeVisible()
  await page.getByRole('button', { name: 'Zur Mathematik' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')
})

test('settings change theme, text size and language, and are kept', async ({ page }) => {
  await onboardStudent(page)
  await page.getByRole('button', { name: 'Einstellungen' }).click()

  await page.getByRole('group', { name: 'Farbschema' }).getByText('Dunkel').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

  await page.getByRole('group', { name: 'Schriftgrösse' }).getByText('Sehr gross').click()
  await page.getByRole('group', { name: 'Sprache' }).getByText('Français').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Réglages')

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CH')
  const scale = await page.evaluate(() =>
    document.documentElement.style.getPropertyValue('--text-scale'),
  )
  expect(scale).toBe('1.3')
})

test('reduced motion setting is applied to the document', async ({ page }) => {
  await onboardStudent(page)
  await page.getByRole('button', { name: 'Einstellungen' }).click()
  await page.getByRole('group', { name: 'Animationen' }).getByText('Wenig').click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
})

test('years 1–2 get the school font automatically', async ({ page }) => {
  await onboardStudent(page, { year: 1 })
  await expect(page.locator('html')).toHaveAttribute('data-font', 'school')
  await expect(page.locator('html')).toHaveAttribute('data-cycle', '1')
})

test('a profile can be deleted after confirming', async ({ page }) => {
  await onboardStudent(page, { name: 'Mia' })
  await page.getByRole('button', { name: 'Einstellungen' }).click()
  await page.getByRole('button', { name: 'Profil löschen: Mia' }).click()
  await expect(page.getByRole('dialog')).toContainText('Mia löschen?')
  await page.getByRole('dialog').getByRole('button', { name: 'Löschen' }).click()
  await page.getByRole('button', { name: 'Zurück' }).click()
  // No profile left: the profile form appears again.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dein Profil')
})

test('a background colour and a pattern can be chosen, and the pattern stands still with less motion', async ({
  page,
}) => {
  await onboardStudent(page)
  await page.goto('/#/settings')
  await page.getByRole('radio', { name: 'Minze' }).check({ force: true })
  await page.getByRole('radio', { name: 'Wellen' }).check({ force: true })
  const root = page.locator('html')
  await expect(root).toHaveAttribute('data-tint', 'mint')
  await expect(root).toHaveAttribute('data-pattern', 'waves')
  const backdrop = page.locator('.app-backdrop')
  await expect(backdrop).toHaveCSS('animation-name', 'pattern-drift')
  await page.getByRole('radio', { name: 'Wenig' }).check({ force: true })
  await expect(backdrop).toHaveCSS('animation-iteration-count', '1')
  // Kept after a reload.
  await page.reload()
  await expect(root).toHaveAttribute('data-pattern', 'waves')
})
