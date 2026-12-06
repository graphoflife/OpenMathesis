import { expect, test, type Browser, type Page } from '@playwright/test'
import { LANGUAGE_BUTTON, onboardStudent, TEACHER_ROLE, watchErrors } from './helpers.ts'

/** A teacher device with one class, on that class's code screen. */
async function teacherWithClass(browser: Browser, name = '5b') {
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await page.goto('/#/classes')
  await page.locator('[data-class-name]').fill(name)
  await page.locator('[data-create-class]').click()
  await page.locator('[data-codes]').click()
  await expect(page.locator('[data-panel="session"]')).toBeVisible()
  return page
}

async function codeOn(page: Page) {
  const figure = page.locator('[data-teacher-code]')
  await expect(figure).toBeVisible()
  const code = (await figure.getAttribute('data-teacher-code'))!
  const animal = (await figure.locator('[data-animal]').first().getAttribute('data-animal'))!
  return { code, animal }
}

/** The student enters a code by hand and sees what it does. */
async function enter(student: Page, code: string) {
  await student.goto('/#/')
  await student.goto('/#/code')
  await student.locator('[data-join-typed]').fill(code)
  await student.locator('[data-join-read]').click()
}

test('a student joins the class, starts the lesson and saves the playlist from the board', async ({
  browser,
  page: student,
}) => {
  const errors = watchErrors(student)
  const teacher = await teacherWithClass(browser)
  const teacherErrors = watchErrors(teacher)
  await onboardStudent(student, { year: 5 })

  // Class code: same animal on both devices, then the class label on the home screen.
  await teacher.getByRole('radio', { name: 'Klasse', exact: true }).check({ force: true })
  const classCode = await codeOn(teacher)
  expect(classCode.code).toMatch(/^OM1:C/)
  await enter(student, classCode.code)
  await expect(student.locator('[data-join-kind="C"] [data-animal]')).toHaveAttribute(
    'data-animal',
    classCode.animal,
  )
  await student.locator('[data-join-apply]').click()
  await expect(student.locator('[data-class-label]')).toHaveText('Klasse 5b')

  // Session code, typed as the short code: the lesson starts.
  await teacher.getByRole('radio', { name: 'Lektion' }).check({ force: true })
  await teacher.getByRole('radio', { name: 'Aufgaben' }).check({ force: true })
  await teacher.locator('[data-topic]').first().check()
  const short = (await teacher.locator('[data-short-code]').textContent())!
  expect(short).toMatch(/^[0-9A-Z]{4}-[0-9A-Z]{4}$/)
  await enter(student, short)
  await expect(student.locator('[data-join-kind="S"]')).toContainText('Lektion: 10 Aufgaben')
  await student.locator('[data-join-apply]').click()
  await expect(student.locator('[data-prompt]')).toBeVisible()

  // The full (signed) session code works too.
  const session = await codeOn(teacher)
  await enter(student, session.code)
  await expect(student.locator('[data-join-kind="S"] [data-animal]')).toHaveAttribute(
    'data-animal',
    session.animal,
  )

  // Playlist from the board: the QR code shortcut gives the same animal.
  await teacher.getByRole('radio', { name: 'Playlist' }).check({ force: true })
  await teacher.locator('[data-board-topic]').selectOption({ index: 1 })
  await teacher.locator('[data-board-add]').click()
  const boardAnimal = await teacher
    .locator('[data-board] [data-animal]')
    .getAttribute('data-animal')
  await teacher.locator('[data-board-qr]').click()
  const playlist = await codeOn(teacher)
  await enter(student, playlist.code)
  await expect(student.locator('[data-join-kind="P"] [data-animal]').first()).toHaveAttribute(
    'data-animal',
    boardAnimal!,
  )
  await student.locator('[data-join-apply]').click()
  await expect(student.locator('[data-board] [data-animal]')).toHaveAttribute(
    'data-animal',
    boardAnimal!,
  )
  await student.locator('[data-play-playlist]').click()
  await expect(student.locator('[data-prompt]')).toBeVisible()

  errors.expectNone()
  teacherErrors.expectNone()
  await teacher.context().close()
})

test('a code of another class is refused once the student belongs to a class', async ({
  browser,
  page: student,
}) => {
  const first = await teacherWithClass(browser, '5a')
  const second = await teacherWithClass(browser, '6c')
  await onboardStudent(student, { year: 5 })

  await first.getByRole('radio', { name: 'Klasse', exact: true }).check({ force: true })
  await enter(student, (await codeOn(first)).code)
  await student.locator('[data-join-apply]').click()
  await expect(student.locator('[data-class-label]')).toHaveText('Klasse 5a')

  // The other class's session code: refused.
  await second.getByRole('radio', { name: 'Lektion' }).check({ force: true })
  await enter(student, (await codeOn(second)).code)
  await expect(student.locator('[data-join-error]')).toHaveAttribute(
    'data-join-error',
    'otherClass',
  )

  // An export code under the wrong camera: a calm hint.
  await enter(student, 'OM1:E0000')
  await expect(student.locator('[data-join-error]')).toHaveAttribute('data-join-error', 'export')

  await first.context().close()
  await second.context().close()
})

test('a student builds a playlist by hand and plans it for a weekday', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 5 })
  await page.locator('[data-link="playlists"]').click()
  await page.locator('[data-new-playlist]').click()
  await page.locator('[data-playlist-name]').fill('Brüche')
  await page.locator('[data-board-topic]').selectOption({ index: 1 })
  await page.locator('[data-board-count]').selectOption('3')
  await page.locator('[data-board-add]').click()
  await expect(page.locator('[data-board] [data-entry]')).toHaveCount(1)
  await page.locator('[data-day="1"]').click()
  await expect(page.locator('[data-day="1"]')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('[data-play-playlist]').click()
  await expect(page.locator('[data-prompt]')).toBeVisible()
  await page.goto('/#/playlists')
  // On a Monday the playlist also shows under "today in the Wochenplan".
  await expect(page.locator('[data-playlist]').last()).toContainText('Brüche')
  errors.expectNone()
})

test('a student skips the calibration and skips problems freely', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 5 })
  await page.locator('[data-subject="math"]').click()
  await page.locator('[data-start]').click()
  await page.locator('[data-calibration-intro] [data-skip-calibration]').click()
  const prompt = page.locator('[data-prompt]')
  await expect(prompt).toBeVisible()
  const first = await prompt.textContent()
  await page.locator('[data-skip]').click()
  await expect(prompt).toBeVisible()
  // Next time the subject starts at once: every area counts as calibrated.
  await page.goto('/#/subject/math')
  await page.locator('[data-start]').click()
  await expect(prompt).toBeVisible()
  expect(first).toBeTruthy()
  errors.expectNone()
})

test('the teacher limits skipping for one student with a personal code', async ({
  browser,
  page: student,
}) => {
  const teacher = await teacherWithClass(browser)
  await onboardStudent(student, { name: 'Mia', year: 5 })
  await teacher.getByRole('radio', { name: 'Klasse', exact: true }).check({ force: true })
  await enter(student, (await codeOn(teacher)).code)
  await student.locator('[data-join-apply]').click()

  // The teacher reads the student's export code at the scan station.
  await student.locator('[data-link="export"]').click()
  const exportCode = (await student.locator('[data-code]').getAttribute('data-code'))!
  const classUrl = teacher.url().replace(/\/codes\/.*$/, '')
  await teacher.goto(`${classUrl}/scan`)
  await teacher.locator('[data-paste]').fill(exportCode)
  await teacher.locator('[data-read]').click()
  await teacher.goto(classUrl)
  await teacher.getByRole('link', { name: /Mia/ }).first().click()
  await expect(teacher.locator('[data-skip-rate]')).toBeVisible()
  await teacher.getByRole('radio', { name: 'Nicht möglich' }).check({ force: true })
  await teacher.locator('[data-skip-code]').click()
  const rules = await codeOn(teacher)

  await enter(student, rules.code)
  await expect(student.locator('[data-join-kind="R"]')).toBeVisible()
  await student.locator('[data-join-apply]').click()
  // Saved, then back home; only then on to practice.
  await expect(student.getByText('Einstellung übernommen')).toBeVisible()
  await expect(student).toHaveURL(/#\/$/)
  await student.goto('/#/practice/frac.add.unlike')
  await expect(student.locator('[data-prompt]')).toBeVisible()
  await expect(student.locator('[data-skip]')).toHaveCount(0)
  await teacher.context().close()
})
