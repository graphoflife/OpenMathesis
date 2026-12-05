import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { LANGUAGE_BUTTON, TEACHER_ROLE, watchErrors } from './helpers.ts'

async function asTeacher(page: Page) {
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await page.locator('[data-link="exam"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Prüfungen und Arbeitsblätter')
}

async function addTopic(page: Page, topic: string, difficulty: string, count: string) {
  await page.locator('[data-board-topic]').selectOption({ label: topic })
  await page.locator('[data-board-difficulty]').selectOption({ label: difficulty })
  await page.locator('[data-board-count]').selectOption(count)
  await page.locator('[data-board-add]').click()
}

/** The text of a PDF (poppler's pdftotext, on the dev machine and in CI). */
function pdfText(path: string): string {
  return execFileSync('pdftotext', ['-layout', path, '-'], { encoding: 'utf8' })
}

function pdfPages(path: string): number {
  const info = execFileSync('pdfinfo', [path], { encoding: 'utf8' })
  return Number(/Pages:\s+(\d+)/.exec(info)?.[1])
}

// PLAN.md 10.2: a four-page exam with fractions, a figure and a word problem, in two variants.
test('an exam with fractions, a figure and variants is saved as a PDF', async ({ page }, info) => {
  test.slow()
  const errors = watchErrors(page)
  await asTeacher(page)
  await page.getByLabel('Titel').fill('Brüche Probe')
  await addTopic(page, 'Brüche addieren und subtrahieren', 'mittel', '5')
  await addTopic(page, 'Brüche verstehen', 'leicht', '3')
  await page.locator('[data-exam-points]').first().selectOption('2')
  await page.getByLabel('A und B').check()
  await expect(page.locator('[data-exam-preview]')).toContainText('Serie A')
  await expect(page.locator('[data-exam-preview] li')).toHaveCount(8)
  const seed = await page.locator('[data-exam-seed] input, input[data-exam-seed]').inputValue()

  const download = page.waitForEvent('download')
  const started = Date.now()
  await page.locator('[data-exam-save]').click()
  const file = await download
  const elapsed = Date.now() - started
  const path = info.outputPath('exam.pdf')
  await file.saveAs(path)
  expect(readFileSync(path).subarray(0, 5).toString()).toBe('%PDF-')
  expect(file.suggestedFilename()).toBe(`Brüche Probe ${seed}.pdf`)

  const text = pdfText(path)
  expect(text).toContain('Brüche Probe')
  expect(text).toContain('Serie A')
  expect(text).toContain('Serie B')
  expect(text).toContain('Lösungen – Serie A')
  expect(text).toContain('(2 Punkte)')
  expect(text).toContain(`Seed ${seed}`)
  expect(text).toMatch(/Punkte:\s+\/ 13/)
  expect(pdfPages(path)).toBeGreaterThanOrEqual(4)
  // Well under the plan's 3 s for four pages on a teacher device; generous for CI.
  expect(elapsed).toBeLessThan(15_000)
  errors.expectNone()
})

test('the same seed gives the same problems; a worksheet has no points', async ({ page }) => {
  await asTeacher(page)
  await addTopic(page, 'Lineare Gleichungen', 'schwer', '3')
  const seedField = page.locator('[data-exam-seed] input, input[data-exam-seed]')
  const seed = await seedField.inputValue()
  const preview = page.locator('[data-exam-preview] ol')
  const first = await preview.innerText()
  await page.getByRole('button', { name: 'Neue Zahlen' }).click()
  await expect(preview).not.toHaveText(first)
  await seedField.fill(seed.toLowerCase().replace('-', ''))
  await expect.poll(() => preview.innerText()).toBe(first)

  await page.getByLabel('Arbeitsblatt').check()
  await expect(page.locator('[data-exam-points]')).toHaveCount(0)
  await expect(page.locator('[data-exam-preview]')).not.toContainText('Punkte')
})

// The sheet's language is chosen apart from the app's; all five print.
const SHEETS = [
  { locale: 'fr-CH', title: 'Examen', words: ['Nom', 'Corrigé'] },
  { locale: 'it-CH', title: 'Verifica', words: ['Nome', 'Soluzioni'] },
  { locale: 'en', title: 'Exam', words: ['Name', 'Solutions'] },
  { locale: 'rm', title: 'Examen', words: ['Num', 'Soluziuns'] },
]

for (const sheet of SHEETS) {
  test(`the sheet can be in another language than the app: ${sheet.locale}`, async ({
    page,
  }, info) => {
    await asTeacher(page)
    await addTopic(page, 'Brüche addieren und subtrahieren', 'leicht', '3')
    await page.locator('[data-exam-locale]').selectOption(sheet.locale)
    await expect(page.locator('[data-exam-preview] h2')).toHaveText(sheet.title)
    const download = page.waitForEvent('download')
    await page.locator('[data-exam-save]').click()
    const path = info.outputPath('sheet.pdf')
    await (await download).saveAs(path)
    const text = pdfText(path)
    for (const word of sheet.words) expect(text).toContain(word)
    expect(text).not.toContain('ß')
  })
}
