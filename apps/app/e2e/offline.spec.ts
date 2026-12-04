import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors, watchRequests } from './helpers.ts'

test.describe('offline and privacy', () => {
  test.use({ serviceWorkers: 'allow' })

  test('the production build carries a CSP that forbids other origins', async ({ page }) => {
    await page.goto('/')
    const csp = await page
      .locator('meta[http-equiv="Content-Security-Policy"]')
      .getAttribute('content')
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("connect-src 'self'")
    expect(csp).not.toContain('*')
  })

  test('works offline after the first visit', async ({ page, context, baseURL }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop',
      'service worker behaviour is viewport-independent',
    )
    const requests = watchRequests(page)
    const errors = watchErrors(page)

    await page.goto('/')
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    // Reload once so the page is controlled by the service worker.
    await page.reload()
    await expect
      .poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null))
      .toBe(true)

    await context.setOffline(true)
    await page.reload()
    await onboardStudent(page, { name: 'Offline' })
    await page.locator('[data-subject="math"]').click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')

    requests.expectOnlySameOrigin(baseURL!)
    errors.expectNone()
  })
})
