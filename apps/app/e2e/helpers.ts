import { expect, type Page } from '@playwright/test'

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
  }: {
    locale?: string
    name?: string
    year?: number
    choice?: boolean
    skipTheory?: boolean
  } = {},
) {
  if (skipTheory) {
    // The theory pages before a round are tested in theory.spec.ts; elsewhere they are passed.
    await page.addLocatorHandler(page.locator('[data-theory="first"] [data-theory-skip]'), (skip) =>
      skip.click(),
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
