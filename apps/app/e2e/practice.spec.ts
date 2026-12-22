import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, pastTheory, startFromZero, watchErrors } from './helpers.ts'

/** The numbers in the problem text (KaTeX repeats them for screen readers, so take the first ones). */
async function promptNumbers(page: Page): Promise<number[]> {
  await expect(page.locator('[data-prompt]')).toBeVisible()
  const text = await page.locator('[data-prompt]').innerText()
  return (text.match(/\d+/g) ?? []).map(Number)
}

async function answer(page: Page, value: number | string) {
  // The practice screen loads lazily; type only once the answer box has focus.
  await expect(page.getByRole('textbox', { name: 'Antwort' })).toBeFocused()
  await page.keyboard.type(String(value))
  await page.keyboard.press('Enter')
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
const lcm = (numbers: number[]) => numbers.reduce((x, y) => (x * y) / gcd(x, y))

/** Solves the times-table problem on screen: "7 · 8" or, at higher levels, "□ · 8 = 56". */
async function solveProduct(page: Page) {
  await expect(page.locator('[data-prompt]')).toBeVisible()
  const missing = (await page.locator('[data-prompt]').innerText()).includes('□')
  const [a = 0, b = 0] = await promptNumbers(page)
  await answer(page, missing ? b / a : a * b)
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  await page.keyboard.press('Enter')
}

test('a problem is checked, retried and explained', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  // Subject overview → topic page → one skill (PLAN.md section 12).
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-topic="num.times-tables"]').first().click()
  await expect(page.locator('[data-topic-page]')).toBeVisible()
  await page.locator('[data-skill="num.mul.facts"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Einmaleins')
  await expect(page.locator('[data-prompt]')).toBeVisible()

  // Right at the first try; Enter goes on to the next problem.
  await solveProduct(page)

  // Wrong twice: a second chance, then the worked solution.
  const [c = 0, d = 0] = await promptNumbers(page)
  await answer(page, c * d + 1)
  await expect(page.locator('[data-feedback="retry"]')).toContainText('Versuch es noch einmal')
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="reveal"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Lösungsweg' })).toBeVisible()
  await page.getByRole('button', { name: 'Weiter' }).click()
  await expect(page.locator('[data-feedback]')).toHaveCount(0)
  errors.expectNone()
})

test('hints come one at a time, then the steps', async ({ page }) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.lcm')
  await page.getByRole('button', { name: 'Wie geht das?' }).click()
  const help = page.getByRole('region', { name: 'Wie geht das?' })
  await expect(help.locator('p')).toHaveCount(1)
  await help.getByRole('button', { name: 'Lösungsweg zeigen' }).click()
  await expect(help.locator('ol > li')).toHaveCount(1)
  await help.getByRole('button', { name: 'Alle Schritte' }).click()
  expect(await help.locator('ol > li').count()).toBeGreaterThan(1)
})

// PLAN.md 7.3: the lcm step of 1/4 + 1/6 opens by itself until the learner model counts the lcm as secure.
test('a sub-step opens by itself until its skill is known', async ({ page }) => {
  test.setTimeout(180_000)
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 6 })

  const lcmStep = page.locator('[data-sub-skill="num.lcm"]')
  const openLessonExample = async () => {
    await page.evaluate(() => (location.hash = '#/practice/frac.add.unlike'))
    await page.getByRole('button', { name: 'Erklärung' }).click()
    // The lesson's pages, one per screen, up to its worked example.
    const example = page.getByText('Beispiel', { exact: true })
    for (let i = 0; i < 8 && !(await example.isVisible()); i++) {
      await page.locator('[data-theory-next]').click()
    }
    await expect(example).toBeVisible()
  }

  await openLessonExample()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('[data-sub-skill="frac.expand"]').first()).toHaveAttribute(
    'aria-expanded',
    'true',
  )

  // Rounds of lcm problems, all right at the first try, until the summary shows the lcm as secure.
  await page.evaluate(() => (location.hash = '#/practice/num.lcm'))
  const summary = page.locator('[data-session-summary]')
  const secure = summary.getByText(/Sicher|Beherrscht/)
  for (let round = 0; round < 4; round++) {
    for (let i = 0; i < 10; i++) {
      const numbers = await promptNumbers(page)
      await answer(page, lcm(numbers))
      await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
      await page.keyboard.press('Enter')
    }
    await expect(summary).toBeVisible()
    if ((await secure.count()) > 0) break
    await summary.getByRole('button', { name: 'Weiter üben' }).click()
  }
  await expect(secure.first()).toBeVisible()

  await openLessonExample()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('[data-sub-skill="frac.expand"]').first()).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  // The student can still open it.
  await lcmStep.click()
  await expect(lcmStep).toHaveAttribute('aria-expanded', 'true')
  errors.expectNone()
})

test('a round ends after ten problems with a summary and no score', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.mul.facts')
  for (let i = 0; i < 10; i++) await solveProduct(page)
  const summary = page.locator('[data-session-summary]')
  await expect(summary.getByRole('heading', { name: 'Übungszeit fertig' })).toBeVisible()
  await expect(summary).toContainText('10 Aufgaben')
  await expect(page.getByText(/\d+ ?%|Punkte|Rang/)).toHaveCount(0)
  await summary.getByRole('button', { name: 'Weiter üben' }).click()
  await expect(page.locator('[data-prompt]')).toBeVisible()
  errors.expectNone()
})

test('three misses on a skill offer its lesson', async ({ page }) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.mul.facts')
  for (let i = 0; i < 3; i++) {
    // Not solving is fine: two tries, then the solution, then on.
    await answer(page, 0)
    await page.keyboard.press('Enter')
    await page.getByRole('button', { name: 'Weiter' }).click()
  }
  const offer = page.locator('[data-lesson-offer]')
  await expect(offer).toContainText('Einmaleins')
  await offer.getByRole('button', { name: 'Erklärung zeigen' }).click()
  await expect(offer).toHaveCount(0)
  // The lesson's pages fill the screen; closing them goes on with the session.
  const lesson = page.locator('[data-theory="lesson"]')
  await expect(lesson.getByRole('heading', { level: 1 })).toContainText('Einmaleins')
  await expect(page.locator('[data-prompt]')).toHaveCount(0)
  await lesson.locator('[data-theory-skip]').click()
  await expect(lesson).toHaveCount(0)
  await expect(page.locator('[data-prompt], [data-session-summary]').first()).toBeVisible()
})

// PLAN.md 18 A: two "Noch nicht gelernt" in a row offer to start from zero instead.
test('the level check offers to start from zero after two "not learned yet"', async ({ page }) => {
  const errors = watchErrors(page)
  await page.clock.install()
  await onboardStudent(page, { year: 5 })
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-start]').click()
  await expect(page.locator('[data-know-much]')).toBeVisible()
  await page.locator('[data-find-level]').click()
  const notLearned = page.locator('[data-not-learned]')
  const offer = page.locator('[data-zero-offer]')
  for (let i = 0; i < 2; i++) {
    await expect(offer).toHaveCount(0)
    await page.clock.fastForward(5000)
    await notLearned.click()
  }
  await offer.locator('[data-from-zero]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')
  await pastTheory(page)
  errors.expectNone()
})

// PLAN.md 8.5: a new profile is calibrated first, then the feed starts.
test('a new profile goes through calibration to the feed', async ({ page }) => {
  const errors = watchErrors(page)
  // A controllable clock skips the seconds before "Not learned yet" is enabled.
  await page.clock.install()
  await onboardStudent(page, { year: 3 })
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-start]').click()
  await expect(page.locator('[data-calibration-intro]')).toContainText('normal')
  await page.locator('[data-find-level]').click()

  // "Not learned yet" for every item: calibration stops early and moves on by itself.
  const notLearned = page.locator('[data-not-learned]')
  const done = page.locator('[data-calibration-done]')
  for (let i = 0; i < 15 && !(await done.isVisible()); i++) {
    await expect(notLearned).toBeDisabled()
    await page.clock.fastForward(5000)
    await notLearned.click()
  }
  await expect(done).toBeVisible()
  await done.getByRole('button', { name: 'Üben starten' }).click()

  // A skill not learned yet starts with its lesson's pages.
  const lesson = page.locator('[data-theory="lesson"] [data-theory-skip]')
  await lesson.or(page.locator('[data-prompt]')).first().waitFor()
  if (await lesson.isVisible()) await lesson.click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mathematik')
  await expect(page.locator('[data-prompt]')).toBeVisible()
  // Nothing answered yet: Back leaves at once, without a summary.
  await page.getByRole('button', { name: 'Zurück' }).click()
  await expect(page.locator('[data-start]')).toBeVisible()
  errors.expectNone()
})

test('a problem fits on one screen; the calculation has its own line and "?" explains more', async ({
  page,
}) => {
  await onboardStudent(page, { year: 6 })
  await page.goto('/#/practice/frac.add.unlike')
  await expect(page.locator('[data-prompt-math]')).toBeVisible()
  await expect(page.locator('[data-prompt] p').first()).toHaveText('Berechne.')
  // No scrolling up and down while solving (PLAN.md 12, user feedback 2026-12-05).
  const fits = await page.evaluate(
    () => document.documentElement.scrollHeight <= window.innerHeight,
  )
  expect(fits).toBe(true)
  await expect(page.getByRole('button', { name: 'Prüfen' })).toBeInViewport()
  await page.locator('[data-how-toggle]').click()
  const how = page.getByRole('dialog', { name: 'Genauere Anleitung' })
  await expect(how).toContainText('Zähler')
  await page.keyboard.press('Escape')
  await expect(how).toHaveCount(0)
})

test('some problems are multiple choice, and "Never" in Settings turns them off', async ({
  page,
}) => {
  await onboardStudent(page, { year: 6, choice: true })
  await page.goto('/#/practice/num.lcm')
  // About a third of the problems are offered as four options; solve until one comes.
  const options = page.getByRole('radiogroup', { name: 'Wähle eine Antwort' })
  const box = page.getByRole('textbox', { name: 'Antwort' })
  const again = page.getByRole('button', { name: 'Weiter üben' })
  for (let i = 0; i < 25; i++) {
    await expect(options.or(box).or(again)).toBeVisible()
    if (await again.isVisible()) await again.click()
    await expect(options.or(box)).toBeVisible()
    if (await options.isVisible()) break
    const numbers = await promptNumbers(page)
    await answer(
      page,
      numbers.reduce((a, b) => (a * b) / gcd(a, b)),
    )
    await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
    await page.keyboard.press('Enter')
  }
  await expect(options.getByRole('radio')).toHaveCount(4)
  await options.getByRole('radio').first().click()
  await page.getByRole('button', { name: 'Prüfen' }).click()
  await expect(page.locator('[data-feedback]')).toBeVisible()
})

test('the words on "How?" and "Skip" are not cut off', async ({ page }) => {
  await onboardStudent(page, { year: 4 })
  await page.goto('/#/practice/num.mul.facts')
  const skip = page.locator('[data-skip]')
  await expect(skip).toBeVisible()
  for (const button of [skip, page.getByRole('button', { name: 'Wie geht das?' })]) {
    // Only as wide as shown: nothing hidden behind "…".
    const cut = await button.evaluate((el) =>
      [el, ...el.querySelectorAll('span')].some(
        (e) =>
          e.scrollWidth > e.clientWidth + 1 &&
          getComputedStyle(e).display !== 'inline' &&
          !getComputedStyle(e).clipPath.startsWith('inset'),
      ),
    )
    expect(cut).toBe(false)
  }
})

test('"Prüfen" and "Weiter" sit on the same spot, so a student can tap on', async ({ page }) => {
  await onboardStudent(page, { year: 5 })
  await page.goto('/#/practice/num.add1000.semi')
  await page.locator('[data-prompt]').waitFor()
  await page.keyboard.type('1')
  const check = page.getByRole('button', { name: 'Prüfen' })
  // The problem slides in; measure once it has arrived.
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
  const before = (await check.boundingBox())!
  await check.click()
  await page.keyboard.type('2')
  await page.getByRole('button', { name: 'Prüfen' }).click()
  const next = page.locator('[data-next]')
  await expect(next).toBeVisible()
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
  const after = (await next.boundingBox())!
  expect(Math.abs(after.x - before.x)).toBeLessThan(2)
  expect(Math.abs(after.y - before.y)).toBeLessThan(2)
})

// User, 2026-12-06: a subject's autopilot stays inside the subject; the home page mixes all.
test('the autopilot of a subject stays in that subject; the home page mixes all', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 1 })
  await page.locator('[data-subject="nmg"]').click()
  await page.locator('[data-modes-help] summary').click()
  await expect(page.locator('[data-modes-help] dl')).toBeVisible()
  await page.locator('[data-start]').click()
  await startFromZero(page)
  // Only NMG items: the mathematics tool is never offered beside them.
  for (let i = 0; i < 4; i++) {
    await pastTheory(page)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Natur, Mensch, Gesellschaft')
    await expect(page.locator('[data-rechenblatt-toggle]')).toHaveCount(0)
    await page.locator('[data-skip]').click()
  }
  await page.goto('/#/')
  await page.locator('[data-link="learn-all"]').click()
  await expect(page).toHaveURL(/#\/learn\/all$/)
  errors.expectNone()
})
