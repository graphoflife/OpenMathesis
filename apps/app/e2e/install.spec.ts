import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

// Phase 10: the settings explain installing; with the browser's install event they offer the button.
test('the settings offer installing the app when the browser allows it', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/settings')
  const section = page.locator('[data-install]')
  await expect(section).toHaveAttribute('data-install', 'manual')
  await expect(section).toContainText('App installieren')

  // What Chromium does when the app may be installed (headless never fires it).
  await page.evaluate(() => {
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: () => Promise.resolve(),
      userChoice: Promise.resolve({ outcome: 'accepted' }),
    })
    window.dispatchEvent(event)
  })
  await expect(section).toHaveAttribute('data-install', 'prompt')
  await section.locator('[data-install-button]').click()
  await expect(section).toHaveAttribute('data-install', 'installed')
  await expect(section).toContainText('als App installiert')
  errors.expectNone()
})
