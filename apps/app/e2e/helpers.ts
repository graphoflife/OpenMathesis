import { expect, type Page } from '@playwright/test'

/** The build includes the prototypes (the village world): `VITE_PROTOTYPES=1`, as in vite.config.ts. */
export const PROTOTYPES = process.env.VITE_PROTOTYPES === '1'

/**
 * Starts at zero on the first "Lernen" of a subject ("Ich fange bei null an") and, when the first
 * skill's theory opens before the problem, skips it.
 */
export async function startFromZero(page: Page) {
  await page.locator('[data-calibration-intro] [data-from-zero]').click()
  await pastTheory(page)
}

/** Waits for the next problem, skipping the lesson a new skill opens with. */
export async function pastTheory(page: Page) {
  const prompt = page.locator('[data-prompt]')
  const skip = page.locator('[data-theory-skip], [data-lesson-try] [data-skip]')
  await expect(prompt.or(skip).first()).toBeVisible()
  while (await skip.isVisible()) await skip.click()
  await expect(prompt).toBeVisible()
}

export const LANGUAGE_BUTTON: Record<string, string> = {
  'de-CH': 'Deutsch',
  'fr-CH': 'Français',
  'it-CH': 'Italiano',
  en: 'English',
  rm: 'Rumantsch',
}

/** Text of the "I'm learning" role button per locale (from the message catalogs). */
export const STUDENT_ROLE: Record<string, string> = {
  'de-CH': 'Ich lerne',
  'fr-CH': 'J’apprends',
  'it-CH': 'Imparo',
  en: 'I’m learning',
  rm: 'Jau emprend',
}

export const TEACHER_ROLE: Record<string, string> = {
  'de-CH': 'Ich unterrichte',
  'fr-CH': 'J’enseigne',
  'it-CH': 'Insegno',
  en: 'I’m teaching',
  rm: 'Jau instruesch',
}

export const SUBMIT_PROFILE: Record<string, string> = {
  'de-CH': 'Los geht’s!',
  'fr-CH': 'C’est parti !',
  'it-CH': 'Si parte!',
  en: 'Let’s go!',
  rm: 'Andain!',
}

/**
 * Collects every request the page makes. The app must never contact another
 * origin (PLAN.md principle 2); call `expectOnlySameOrigin` at the end.
 */
export function watchRequests(page: Page) {
  const urls: string[] = []
  page.on('request', (request) => urls.push(request.url()))
  return {
    urls,
    expectOnlySameOrigin(baseURL: string) {
      const origin = new URL(baseURL).origin
      const foreign = urls.filter((url) => {
        if (url.startsWith('data:') || url.startsWith('blob:')) return false
        return new URL(url).origin !== origin
      })
      expect(foreign, 'requests to other origins').toEqual([])
    },
  }
}

/** Fails on console errors, page errors and CSP violations. */
export function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return {
    errors,
    expectNone() {
      expect(errors, 'console errors').toEqual([])
    },
  }
}

/** Runs the first-start flow as a student and lands on the home screen. */
export async function onboardStudent(
  page: Page,
  {
    locale = 'de-CH',
    name = 'Mia',
    year = 3,
    choice = false,
    skipTheory = true,
    skipIntros = true,
  }: {
    locale?: string
    name?: string
    year?: number
    choice?: boolean
    skipTheory?: boolean
    skipIntros?: boolean
  } = {},
) {
  if (skipTheory) {
    // The theory pages before a round are tested in theory.spec.ts; elsewhere they are passed.
    await page.addLocatorHandler(page.locator('[data-theory="first"] [data-theory-skip]'), (skip) =>
      skip.click(),
    )
    // The lesson before a new skill's first item (try first, then the pages): passed too.
    await page.addLocatorHandler(page.locator('[data-lesson-try] [data-skip]'), (skip) =>
      skip.click(),
    )
    await page.addLocatorHandler(page.locator('[data-theory="new"] [data-theory-skip]'), (skip) =>
      skip.click(),
    )
  }
  if (skipIntros) {
    // "Neu für dich" before a new word is tested in dutch.spec.ts; elsewhere it is passed.
    // Up to three come in a row with the same button: the handler does not wait for it to go.
    await page.addLocatorHandler(
      page.locator('[data-word-intro] [data-word-continue]'),
      (next) => next.click(),
      { noWaitAfter: true },
    )
  }
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON[locale] }).click()
  await page.getByRole('button', { name: STUDENT_ROLE[locale] }).click()
  await page.getByRole('textbox').fill(name)
  await page
    .getByRole('group')
    .first()
    .getByRole('radio')
    .nth(year - 1)
    .check({ force: true })
  await page.getByRole('button', { name: SUBMIT_PROFILE[locale] }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(name)
  // Tests type their answers unless they ask for multiple choice (Settings, "Never").
  if (!choice) {
    await page.goto('/#/settings')
    await page.locator('input[name="choice"][value="off"]').check({ force: true })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(name)
  }
}
