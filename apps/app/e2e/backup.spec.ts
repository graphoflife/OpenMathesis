import { readFile, writeFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { LANGUAGE_BUTTON, onboardStudent, TEACHER_ROLE, watchErrors } from './helpers.ts'

// Phase 10: the backup file carries a device's profiles to another device.
test('a backup saved on one device brings the profiles back on another', async ({
  page,
  browser,
}, info) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { name: 'Mia', year: 4 })
  await page.goto('/#/settings')
  const section = page.locator('[data-backup]')
  await expect(section).toContainText('noch keine Sicherung')
  const download = page.waitForEvent('download')
  await section.locator('[data-backup-save]').click()
  const saved = await download
  expect(saved.suggestedFilename()).toMatch(/^openmathesis-backup-\d{4}-\d{2}-\d{2}\.json$/)
  const file = info.outputPath('backup.json')
  await saved.saveAs(file)
  const data = JSON.parse(await readFile(file, 'utf8')) as { profiles: { name: string }[] }
  expect(data.profiles.map((p) => p.name)).toEqual(['Mia'])
  await expect(section).toContainText('Letzte Sicherung')
  errors.expectNone()

  // Another device with a profile of its own.
  const other = await (await browser.newContext()).newPage()
  const otherErrors = watchErrors(other)
  await onboardStudent(other, { name: 'Lea', year: 6 })
  await other.goto('/#/settings')
  const chooser = other.waitForEvent('filechooser')
  await other.locator('[data-backup-open]').click()
  await (await chooser).setFiles(file)
  const confirm = other.locator('[data-backup-confirm]')
  await expect(other.getByRole('dialog')).toContainText('einem Profil')
  await expect(other.getByRole('dialog')).toContainText('Mia')
  await confirm.click()
  await expect(other.locator('[data-backup] [role="status"]')).toContainText('zurückgeholt')
  await other.reload()
  await expect(other.getByText('Mia', { exact: true })).toBeVisible()
  await expect(other.getByText('Lea', { exact: true }).first()).toBeVisible()
  otherErrors.expectNone()
})

test('another file is refused with a plain message', async ({ page }, info) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/settings')
  const file = info.outputPath('notes.json')
  await writeFile(file, '{"hello": 1}')
  const chooser = page.waitForEvent('filechooser')
  await page.locator('[data-backup-open]').click()
  await (await chooser).setFiles(file)
  await expect(page.locator('[data-backup] [role="status"]')).toContainText('keine Sicherung')
})

test('a teacher device with a class is reminded after two weeks, and "Später" puts it off', async ({
  page,
}) => {
  const start = new Date('2026-12-01T08:00:00')
  await page.clock.install({ time: start })
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await page.goto('/#/classes')
  await page.locator('[data-class-name]').fill('5b')
  await page.locator('[data-create-class]').click()
  await page.goto('/')
  await expect(page.locator('[data-link="classes"]')).toBeVisible()
  await expect(page.locator('[data-backup-reminder]')).toHaveCount(0)

  await page.clock.setSystemTime(new Date('2026-12-16T08:00:00'))
  await page.reload()
  const reminder = page.locator('[data-backup-reminder]')
  await expect(reminder).toContainText('Zeit für eine Sicherung')
  await reminder.locator('[data-backup-later]').click()
  await expect(reminder).toHaveCount(0)
  await page.reload()
  await expect(page.locator('[data-link="classes"]')).toBeVisible()
  await expect(page.locator('[data-backup-reminder]')).toHaveCount(0)
})
