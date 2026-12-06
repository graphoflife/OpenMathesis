import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

/** The German glosses of packs/nl-de and their Dutch answers (topic nl.greetings). */
const WORDS: Record<string, string> = {
  'das Haus': 'het huis',
  'der Apfel': 'de appel',
  'die Schule': 'de school',
  'die Milch': 'de melk',
  'der Hund': 'de hond',
  'die Katze': 'de kat',
  'das Brot': 'het brood',
  'das Velo': 'de fiets',
}

const SENTENCES: Record<string, string[]> = {
  'Ich heisse Anna.': ['Ik', 'heet', 'Anna'],
  'Auf Wiedersehen!': ['Tot', 'ziens'],
  'Wie geht es dir?': ['Hoe', 'gaat', 'het', 'met', 'je'],
  'Ich wohne in Utrecht.': ['Ik', 'woon', 'in', 'Utrecht'],
}

/** The German text between « » in the prompt. */
async function quoted(page: Page): Promise<string> {
  await expect(page.locator('[data-prompt]')).toBeVisible()
  const text = await page.locator('[data-prompt]').innerText()
  return /«([^»]+)»/.exec(text)?.[1]?.trim() ?? ''
}

// The class-free profile ("ohne Klasse", the last school-year choice) sees every subject.
const FREE = 16

test('a class-free profile types a Dutch word and builds a sentence from tiles', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: FREE })
  await page.locator('[data-subject="nl"]').click()
  await page.locator('[data-topic="nl.greetings"]').first().click()
  await expect(page.locator('[data-topic-page]')).toBeVisible()
  // CEFR instead of a school year.
  await expect(page.locator('[data-topic-page]')).toContainText('A1')
  await page.locator('[data-skill="nl.greetings.words"]').click()

  // Text: "Wie heisst «der Hund» auf Niederländisch?" → "de hond".
  const german = await quoted(page)
  expect(Object.keys(WORDS)).toContain(german)
  const box = page.locator('[data-words]')
  await expect(box).toBeFocused()
  await expect(box).toHaveAttribute('lang', 'nl-NL')
  await page.keyboard.type(WORDS[german]!)
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  await page.keyboard.press('Enter')

  // The noun without its article is a near miss: the feedback names the article.
  const next = await quoted(page)
  await page.keyboard.type(WORDS[next]!.split(' ')[1]!)
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-feedback]')).not.toHaveAttribute('data-feedback', 'correct')

  // Tiles: "Bau den Satz auf Niederländisch: «Ich heisse Anna.»"
  await page.goto('/#/practice/nl.greetings.sentences')
  const sentence = await quoted(page)
  const words = SENTENCES[sentence]
  expect(words, sentence).toBeDefined()
  const pool = page.locator('[data-pool]')
  for (const word of words!) {
    await pool
      .locator('[data-tile]', { hasText: new RegExp(`^${word}$`, 'i') })
      .first()
      .click()
  }
  await expect(page.locator('[data-line] [data-placed]')).toHaveCount(words!.length)
  await page.getByRole('button', { name: 'Prüfen' }).click()
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  errors.expectNone()
})
