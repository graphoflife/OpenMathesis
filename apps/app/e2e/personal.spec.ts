import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

const ROOT = fileURLToPath(new URL('../../..', import.meta.url))
const EXAMPLE = `${ROOT}docs/examples/theme-tennis`

const rootVar = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name)

async function importTheme(page: Page, file: string) {
  await page.goto('/#/themes')
  const chooser = page.waitForEvent('filechooser')
  await page.locator('[data-theme-import]').click()
  await (await chooser).setFiles(file)
}

// PLAN.md phase 7: a theme pack built outside the app imports and restyles everything.
test('a theme pack built with omp imports and restyles the app', async ({ page }, info) => {
  const errors = watchErrors(page)
  const file = info.outputPath('tennis.theme.json')
  execFileSync('node', ['packages/pack-cli/src/cli.ts', 'theme', 'build', EXAMPLE, '--out', file], {
    cwd: ROOT,
  })
  await onboardStudent(page, { year: 5 })
  const standardAccent = await rootVar(page, '--color-accent')

  await importTheme(page, file)
  const report = page.locator('[data-theme-report="ok"]')
  await expect(report).toContainText('Tennis')
  await expect(report).toContainText('CC0-1.0')
  await expect(report.locator('img')).toHaveCount(3)
  await report.locator('[data-theme-install]').click()
  await expect(page.locator('[data-theme-tile="tennis"]')).toHaveAttribute('aria-pressed', 'true')

  // Restyled: the tokens, the picture behind the pages, the corner shape and the font.
  const theme = JSON.parse(readFileSync(file, 'utf8')) as {
    colors: Record<'light' | 'dark', Record<string, string>>
  }
  const mode = (await page.evaluate(() => document.documentElement.dataset.theme)) as
    'light' | 'dark'
  const accent = theme.colors[mode]['color-accent']!
  expect(await rootVar(page, '--color-accent')).toBe(accent)
  expect(accent).not.toBe(standardAccent)
  await expect(page.locator('html')).toHaveAttribute('data-pack', 'tennis')
  await expect(page.locator('html')).toHaveAttribute('data-pack-image', '')
  await expect(page.locator('html')).toHaveAttribute('data-font', 'rounded')
  expect(await rootVar(page, '--pack-image')).toMatch(/^url\("data:image\/svg\+xml,/)

  // Every screen uses the tokens: the home page's main tile, a practice problem's Check button.
  await page.goto('/#/')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-pack', 'tennis')
  await page.goto('/#/practice/num.mul.facts')
  await answerProduct(page)
  const next = page.locator('[data-next]')
  await expect(next).toBeVisible()
  const hex = await next.evaluate((el) => {
    const rgb = getComputedStyle(el).backgroundColor.match(/\d+/g)!.map(Number)
    return `#${rgb
      .slice(0, 3)
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')}`
  })
  expect(hex).toBe(accent)

  // Back to Standard; the pack can be removed.
  await page.goto('/#/themes')
  await page.locator('[data-theme-tile="default"]').click()
  await expect(page.locator('html')).not.toHaveAttribute('data-pack', /.*/)
  await page.locator('[data-theme-remove="tennis"]').click()
  await page.locator('[data-confirm-remove]').click()
  await expect(page.locator('[data-theme-tile="tennis"]')).toHaveCount(0)
  errors.expectNone()
})

test('a theme with too little contrast or a script is refused with the reasons', async ({
  page,
}, info) => {
  await onboardStudent(page)
  const file = info.outputPath('bad.theme.json')
  writeFileSync(
    file,
    JSON.stringify({
      format: 'openmathesis-theme',
      formatVersion: 1,
      id: 'grey',
      version: '1.0.0',
      names: { en: 'Grey' },
      license: 'CC0-1.0',
      colors: { light: { 'color-text': '#bbbbbb', 'color-accent': '#cccccc' } },
      stickers: [{ id: 'x', file: 'x.svg', names: { en: 'x' } }],
      files: {
        'x.svg': {
          type: 'image/svg+xml',
          text: '<svg onload="alert(1)"><script>alert(1)</script><circle r="4"/></svg>',
        },
      },
    }),
  )
  await importTheme(page, file)
  const report = page.locator('[data-theme-report="error"]')
  await expect(report).toBeVisible()
  await expect(report.locator('[data-issue="contrast"]').first()).toContainText('Zu wenig Kontrast')
  await expect(report.locator('[data-issue="svg-removed"]')).toBeVisible()
  await expect(report.locator('[data-theme-install]')).toHaveCount(0)
  await expect(page.locator('[data-theme-tile="grey"]')).toHaveCount(0)
})

test('the avatar builder changes the figure everywhere', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page)
  const chip = page.locator('[data-avatar]').first()
  const before = await chip.innerHTML()
  await page.goto('/#/settings')
  await page.locator('[data-link="avatar"]').click()
  await page.locator('input[name="avatar-part"][value="accessory"]').check({ force: true })
  await page.locator('input[name="avatar-accessory"][value="3"]').check({ force: true })
  await page.locator('input[name="avatar-part"][value="hair"]').check({ force: true })
  await page.locator('input[name="avatar-hair"][value="5"]').check({ force: true })
  await page.goto('/#/')
  await expect.poll(() => chip.innerHTML()).not.toBe(before)
  errors.expectNone()
})

/** Answers the times-table problem on screen ("7 · 8" or "□ · 8 = 56"), right. */
async function answerProduct(page: Page) {
  await expect(page.locator('[data-prompt]')).toBeVisible()
  const text = await page.locator('[data-prompt]').innerText()
  const missing = text.includes('□')
  const [a = 0, b = 0] = (text.match(/\d+/g) ?? []).map(Number)
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  await page.keyboard.type(String(missing ? b / a : a * b))
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
}

async function solveProduct(page: Page) {
  await answerProduct(page)
  await page.keyboard.press('Enter')
}

test('a round brings a surprise sticker that goes on the home board', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  // Rewards are on by default; the burst shows for a correct answer.
  await page.goto('/#/practice/num.mul.facts')
  await solveProduct(page)
  await expect(page.locator('[data-reward]')).toBeAttached()
  for (let i = 0; i < 9; i++) await solveProduct(page)
  const summary = page.locator('[data-session-summary]')
  await expect(summary).toBeVisible()
  const found = summary.locator('[data-found]')
  await expect(found).toBeVisible()
  const key = await found.getAttribute('data-found')
  await found.locator('[data-link="board"]').click()

  await page.locator(`[data-collected="${key}"]`).click()
  const placed = page.locator(`[data-placed="${key}"]`)
  await expect(placed).toBeVisible()
  // Moved with the keyboard, made bigger, kept.
  const left = async () => (await placed.boundingBox())!.x
  const x0 = await left()
  await placed.focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect.poll(left).toBeGreaterThan(x0)
  await page.getByRole('button', { name: 'Grösser' }).click()
  await page.goto('/#/')
  await expect(page.locator(`[data-board] [data-sticker="${key}"]`)).toBeVisible()
  errors.expectNone()
})
