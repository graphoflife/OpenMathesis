import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors } from './helpers.ts'

/** German card names of the farm animals deck (packs/nmg-ch), by picture. */
const NAMES: Record<string, string> = {
  cow: 'Kuh',
  hen: 'Huhn',
  sheep: 'Schaf',
  pig: 'Schwein',
  goat: 'Ziege',
  horse: 'Pferd',
  bee: 'Biene',
  duck: 'Ente',
}

/** Answers a card item right: "Was ist das?" or "Welches Bild ist «Kuh»?". Returns the picture. */
async function answerCard(page: Page): Promise<string> {
  const prompt = page.locator('[data-prompt]')
  await expect(prompt).toBeVisible()
  const text = await prompt.innerText()
  const asked = /«(.+)»/.exec(text)?.[1]
  let picture: string
  if (asked) {
    // The pictures are shown without their names; the name stays the accessible name.
    picture = Object.keys(NAMES).find((p) => NAMES[p] === asked)!
    await page.getByRole('radio', { name: asked }).click()
  } else {
    picture = (await page
      .locator('[data-scene="picture"] [data-picture]')
      .first()
      .getAttribute('data-picture'))!
    await page.getByRole('radio', { name: NAMES[picture] }).click()
  }
  await page.getByRole('button', { name: 'Prüfen' }).click()
  await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
  return picture
}

// docs/specs/decks.md: a card chosen from pictures is collected once it was recognised right on a
// later day than it was met (on the first day a choice can be a guess).
test('a card recognised in the feed is collected in the Lernkarten view', async ({ page }) => {
  const errors = watchErrors(page)
  await page.clock.install({ time: new Date('2026-12-10T08:00:00') })
  await onboardStudent(page, { year: 1 })
  await page.locator('[data-subject="nmg"]').click()
  await expect(page.locator('[data-subject-cards]')).toContainText('Lernkarten: 0 von 8')
  await page.locator('[data-topic="nmg.farm-animals"]').first().click()

  // The topic page links the deck; nothing is collected yet, every card is a soft outline.
  const link = page.locator('[data-cards-link]')
  await expect(link).toContainText('0 von 8')
  await link.click()
  await expect(page.locator('[data-card]')).toHaveCount(8)
  await expect(page.locator('[data-card][data-collected="true"]')).toHaveCount(0)
  // A tap turns a card over to its fact; browsing is not scored.
  const cow = page.locator('[data-card="nmg.card.cow"]')
  await cow.getByRole('button', { name: /Kuh/ }).click()
  await expect(cow.getByRole('button', { pressed: true })).toContainText('Die Kuh gibt Milch.')

  // Practise the cards of the topic and recognise one: met, not yet collected.
  await page.goto('/#/practice/nmg.farm-animals.names')
  const picture = await answerCard(page)
  await page.goto('/#/topic/nmg.farm-animals/cards')
  await expect(page.locator('[data-cards-count]')).toContainText('0 von 8')

  // Days later the card is due and comes first; recognised again, it is collected.
  await page.clock.setSystemTime(new Date('2026-12-20T08:00:00'))
  await page.goto('/#/practice/nmg.farm-animals.names')
  expect(await answerCard(page)).toBe(picture)
  await page.goto('/#/topic/nmg.farm-animals/cards')
  await expect(page.locator('[data-cards-count]')).toContainText('1 von 8')
  await expect(page.locator(`[data-card="nmg.card.${picture}"]`)).toHaveAttribute(
    'data-collected',
    'true',
  )
  await expect(page.locator('[data-card][data-collected="true"]')).toHaveCount(1)
  // No ranking, no percentages.
  await expect(page.getByText(/\d+ ?%|Punkte|Rang/)).toHaveCount(0)
  errors.expectNone()
})
