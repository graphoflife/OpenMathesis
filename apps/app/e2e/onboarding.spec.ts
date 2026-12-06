import { expect, test } from '@playwright/test'
import { SCHOOL_YEAR_CHOICES } from '@openmathesis/core'
import {
  LANGUAGE_BUTTON,
  TEACHER_ROLE,
  onboardStudent,
  watchErrors,
  watchRequests,
} from './helpers.ts'

const MATH_NAME: Record<string, string> = {
  'de-CH': 'Mathematik',
  'fr-CH': 'Mathématiques',
  'it-CH': 'Matematica',
  en: 'Mathematics',
  rm: 'Matematica',
}

const LANG_ATTR: Record<string, string> = {
  'de-CH': 'de-CH',
  'fr-CH': 'fr-CH',
  'it-CH': 'it-CH',
  en: 'en',
  rm: 'rm',
}

for (const locale of Object.keys(LANGUAGE_BUTTON)) {
  test(`student first start in ${locale} shows the subject tiles`, async ({ page, baseURL }) => {
    const requests = watchRequests(page)
    const errors = watchErrors(page)

    await onboardStudent(page, { locale, name: 'Mia', year: 5 })

    await expect(page.locator('html')).toHaveAttribute('lang', LANG_ATTR[locale]!)
    const tiles = page.locator('[data-subject]')
    await expect(tiles.first()).toBeVisible()
    // Year 5: school language, mathematics, other languages and the year-1–6 subjects.
    expect(await tiles.count()).toBeGreaterThanOrEqual(10)
    await expect(page.locator('[data-subject="math"]')).toContainText(MATH_NAME[locale]!)
    // The school language comes first, mathematics second.
    await expect(tiles.nth(1)).toHaveAttribute('data-subject', 'math')

    requests.expectOnlySameOrigin(baseURL!)
    errors.expectNone()
  })
}

test('teacher first start shows the teacher home with all subjects', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await page.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Willkommen zurück')
  await expect(page.locator('[data-subject]')).toHaveCount(19)
  errors.expectNone()
})

test('profile form asks for a name and a school year', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'English' }).click()
  await page.getByRole('button', { name: 'I’m learning' }).click()
  await page.getByRole('button', { name: 'Let’s go!' }).click()
  await expect(page.getByText('Please enter a name.')).toBeVisible()
  await expect(page.getByText('Please choose your school year.')).toBeVisible()
})

test('profiles survive a reload and several students can share a device', async ({ page }) => {
  await onboardStudent(page, { name: 'Mia' })
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mia')

  await page.getByRole('button', { name: 'Profil wechseln' }).click()
  await page.getByRole('button', { name: 'Neues Profil' }).click()
  await page.getByRole('textbox').fill('Luca')
  await page.getByRole('group').first().getByRole('radio').nth(7).check({ force: true })
  await page.getByRole('button', { name: 'Los geht’s!' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Luca')

  await page.getByRole('button', { name: 'Profil wechseln' }).click()
  await expect(page.getByRole('button', { name: /Mia/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Luca/ })).toBeVisible()
  await page.getByRole('button', { name: /Mia/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mia')
})

test('a profile without a school year sees every topic and no year filter', async ({ page }) => {
  const errors = watchErrors(page)
  // "Ohne Klasse" is the last choice, after years 1–15.
  await onboardStudent(page, { year: SCHOOL_YEAR_CHOICES.length })
  await expect(page.getByText('Ohne Klasse')).toBeVisible()
  await page.locator('[data-subject="math"]').click()
  await expect(page.locator('[data-topic="eq.quadratic"]').first()).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Alle Klassen' })).toHaveCount(0)
  errors.expectNone()
})
