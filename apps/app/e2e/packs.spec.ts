import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from '@playwright/test'
import { LANGUAGE_BUTTON, onboardStudent, TEACHER_ROLE, watchErrors } from './helpers.ts'

const ROOT = fileURLToPath(new URL('../../..', import.meta.url))
const EXAMPLE = `${ROOT}docs/examples/pack-zeitspannen`

/** The example pack (made through the MCP server), built with omp once per worker. */
function buildExample(out: string): string {
  execFileSync('node', ['packages/pack-cli/src/cli.ts', 'pack', 'build', EXAMPLE, '--out', out], {
    cwd: ROOT,
  })
  return out
}

async function installPack(page: Page, file: string) {
  await page.goto('/#/packs')
  const chooser = page.waitForEvent('filechooser')
  await page.locator('[data-pack-import]').click()
  await (await chooser).setFiles(file)
  const report = page.locator('[data-pack-report="ok"]')
  await expect(report).toContainText('Zeitspannen', { timeout: 30_000 })
  await expect(report).toContainText('CC0-1.0')
  await report.locator('[data-pack-install]').click()
  // The app restarts with the pack.
  await expect(page.locator('[data-pack-item="zeitspannen"]')).toBeVisible({ timeout: 30_000 })
}

// PLAN.md phase 8: a pack built outside the app imports into a clean install, its topic appears in
// the overview, it can be practised, its skills travel in the export to a teacher with the same
// pack, and it can be removed.
test('an imported pack can be practised and shows up in export and dashboard', async ({
  page,
  browser,
}, info) => {
  test.setTimeout(120_000)
  const errors = watchErrors(page)
  const file = buildExample(info.outputPath('zeitspannen.ompack'))
  await onboardStudent(page, { year: 4 })
  await installPack(page, file)

  // The topic is in the math overview.
  await page.goto('/#/subject/math')
  await expect(page.locator('[data-topic="zeit.spannen"]').first()).toBeVisible()

  // Practice: the problem comes from the sandbox; wrong twice gives the worked solution.
  await page.goto('/#/practice/zeit.spanne')
  await expect(page.locator('[data-prompt]')).toBeVisible()
  await expect(page.locator('[data-prompt]')).not.toContainText('TODO')
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  await page.keyboard.type('999')
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="retry"]')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="reveal"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Lösungsweg' })).toBeVisible()

  // The export code.
  await page.goto('/#/')
  await page.locator('[data-link="export"]').click()
  const code = await page
    .getByRole('img', { name: 'QR-Code mit deinem Lernstand' })
    .getAttribute('data-code')
  expect(code).toMatch(/^OM1:E/)

  // A teacher device with the same pack reads it; the class view lists the new topic.
  const context = await browser.newContext()
  const teacher = await context.newPage()
  await teacher.goto('/')
  await teacher.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await teacher.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await installPack(teacher, file)
  await teacher.goto('/#/classes')
  await teacher.locator('[data-class-name]').fill('4a')
  await teacher.locator('[data-create-class]').click()
  await teacher.locator('[data-scan]').click()
  await teacher.locator('[data-paste]').fill(code!)
  await teacher.locator('[data-read]').click()
  await expect(teacher.locator('[data-last="ok"]')).toBeVisible()
  await teacher.locator('[data-done]').click()
  await expect(teacher.getByText('Zeitspannen').first()).toBeVisible()
  await context.close()

  // Remove the pack: the topic is gone.
  await page.goto('/#/packs')
  await page.locator('[data-pack-remove="zeitspannen"]').click()
  await page.locator('[data-confirm-remove]').click()
  await expect(page.locator('[data-pack-item="zeitspannen"]')).toHaveCount(0, { timeout: 30_000 })
  await page.goto('/#/subject/math')
  await expect(page.locator('[data-topic]').first()).toBeVisible()
  await expect(page.locator('[data-topic="zeit.spannen"]')).toHaveCount(0)
  errors.expectNone()
})

test('a broken pack file is refused with the reasons', async ({ page }, info) => {
  const file = buildExample(info.outputPath('zeitspannen.ompack'))
  const broken = info.outputPath('broken.ompack')
  const pack = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
  writeFileSync(broken, JSON.stringify({ ...pack, license: 'GPL-3.0', code: 'while (true) {}' }))
  await onboardStudent(page)
  await page.goto('/#/packs')
  const chooser = page.waitForEvent('filechooser')
  await page.locator('[data-pack-import]').click()
  await (await chooser).setFiles(broken)
  const report = page.locator('[data-pack-report="error"]')
  await expect(report).toBeVisible()
  await expect(report.locator('[data-issue-level="error"]').first()).toContainText('license')
  await expect(report.locator('[data-pack-install]')).toHaveCount(0)
})

test('a pack whose code never returns fails the trial run and is not installed', async ({
  page,
}, info) => {
  const file = buildExample(info.outputPath('zeitspannen.ompack'))
  const looping = info.outputPath('looping.ompack')
  const pack = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
  writeFileSync(
    looping,
    JSON.stringify({ ...pack, code: 'globalThis.__omp = () => { for (;;) {} }' }),
  )
  await onboardStudent(page)
  await page.goto('/#/packs')
  const chooser = page.waitForEvent('filechooser')
  await page.locator('[data-pack-import]').click()
  await (await chooser).setFiles(looping)
  const report = page.locator('[data-pack-report="error"]')
  await expect(report).toBeVisible({ timeout: 30_000 })
  await expect(report.locator('[data-issue-level="error"]')).toContainText('trial run')
  await expect(report.locator('[data-pack-install]')).toHaveCount(0)
})
