import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

test('a student shows the export code and saves it as a file', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.locator('[data-link="export"]').click()
  const qr = page.getByRole('img', { name: 'QR-Code mit deinem Lernstand' })
  await expect(qr).toBeVisible()
  const code = await qr.getAttribute('data-code')
  expect(code).toMatch(/^OM1:E[0-9A-Z $%*+\-./:]+$/)

  const download = page.waitForEvent('download')
  await page.locator('[data-save]').click()
  const file = await download
  expect(file.suggestedFilename()).toMatch(/^openmathesis-.+-\d{4}-\d{2}-\d{2}\.txt$/)
  const text = await readFile(await file.path(), 'utf8')
  expect(text.trim()).toBe(code)
  errors.expectNone()
})
