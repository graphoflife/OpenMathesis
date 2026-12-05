import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

// Phase 10: the privacy statement, in plain words, before onboarding and from the settings.
test('the privacy statement opens before onboarding and from the settings', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await page.locator('[data-link="privacy"]').click()
  await expect(page.locator('[data-privacy]')).toHaveCount(7)
  await expect(page.locator('[data-privacy="camera"]')).toBeVisible()
  await page.goBack()
  await expect(page.locator('[data-link="privacy"]')).toBeVisible()

  await onboardStudent(page, { locale: 'fr-CH', year: 5 })
  await page.goto('/#/settings')
  await page.locator('[data-link="privacy"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Protection des données')
  await expect(page.locator('[data-privacy="short"]')).toContainText('reste sur cet appareil')
  errors.expectNone()
})
