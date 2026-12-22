import { expect, test, type Page } from '@playwright/test'
import { onboardStudent, watchErrors, watchRequests } from './helpers.ts'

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

test('a new word is shown before it is asked, and "Meine Wörter" brings it back days later', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await page.clock.install({ time: new Date('2026-12-10T08:00:00') })
  await onboardStudent(page, { year: FREE, skipIntros: false })
  await page.goto('/#/practice/nl.greetings.words')
  const intro = page.locator('[data-word-intro]')
  await expect(intro).toContainText('Neu für dich')
  // New words are shown (three at most in a row), then asked; each right answer is typed.
  let asked = 0
  for (let i = 0; i < 12 && asked < 4; i++) {
    await expect(page.locator('[data-prompt], [data-word-intro]').first()).toBeVisible()
    if (await intro.isVisible()) {
      await intro.locator('[data-word-continue]').click()
      continue
    }
    const german = await quoted(page)
    await page.locator('[data-words]').fill(WORDS[german]!)
    await page.keyboard.press('Enter')
    await expect(page.locator('[data-feedback="correct"]')).toBeVisible()
    await page.keyboard.press('Enter')
    asked++
  }
  expect(asked).toBe(4)

  // The words met, with when they come back; nothing is due on the same day.
  await page.goto('/#/subject/nl')
  await page.locator('[data-link="words"]').click()
  await expect(page.locator('[data-word]').first()).toBeVisible()
  await expect(page.locator('[data-word]').first()).toContainText('im Lernen')
  await expect(page.locator('[data-review-words]')).toHaveCount(0)

  // Days later they are due: "Wörter wiederholen" asks them, and nothing new.
  await page.clock.setSystemTime(new Date('2026-12-20T08:00:00'))
  await page.reload()
  await page.locator('[data-review-words]').click()
  const german = await quoted(page)
  expect(Object.keys(WORDS)).toContain(german)
  await expect(intro).toHaveCount(0)
  errors.expectNone()
})

test('Dutch is heard without a voice on the device: recordings, kept for offline use', async ({
  page,
  baseURL,
}) => {
  const errors = watchErrors(page)
  const requests = watchRequests(page)
  // A device without any voice; what the app plays is noted (length of each sound in seconds).
  await page.addInitScript(() => {
    speechSynthesis.getVoices = () => []
    const played: number[] = []
    Object.assign(window, { played })
    // eslint-disable-next-line @typescript-eslint/unbound-method -- called with its node below
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      played.push(this.buffer?.duration ?? 0)
      start.apply(this, args)
    }
  })
  const played = () => page.evaluate(() => (window as unknown as { played: number[] }).played)
  const kept = () =>
    page.evaluate(async () => (await (await caches.open('openmathesis-voice')).keys()).length)

  await onboardStudent(page, { year: FREE })
  // Someone who does not open Dutch does not store it.
  await page.locator('[data-subject="math"]').click()
  await expect(page.locator('[data-start]')).toBeVisible()
  expect(await kept()).toBe(0)

  await page.goto('/#/practice/nl.greetings.words')
  const german = await quoted(page)
  await expect(page.locator('[data-voice-missing]')).toHaveCount(0)
  await page.locator('[data-words]').fill(WORDS[german]!)
  await page.keyboard.press('Enter')
  const hear = page.locator('[data-feedback="correct"] [data-hear-words]')
  await expect(hear).toContainText(WORDS[german]!)
  await expect(hear).toHaveAttribute('aria-pressed', 'false')
  const before = (await played()).length
  await hear.click()
  await expect.poll(async () => (await played()).length).toBeGreaterThan(before)
  expect((await played()).at(-1)).toBeGreaterThan(0.3)
  // It ends by itself.
  await expect(hear).toHaveAttribute('aria-pressed', 'false')

  // An older Safari refuses the format: the app's own decoder plays the same clip.
  const natively = (await played()).at(-1)!
  await page.evaluate(() => {
    BaseAudioContext.prototype.decodeAudioData = () => Promise.reject(new Error('refused'))
  })
  const count = (await played()).length
  await hear.click()
  await expect.poll(async () => (await played()).length).toBeGreaterThan(count)
  expect(Math.abs((await played()).at(-1)! - natively)).toBeLessThan(0.1)
  await expect(hear).toHaveAttribute('aria-pressed', 'false')

  // Every file of the voice arrives in the cache.
  const parts = await page.evaluate(async () => {
    const cache = await caches.open('openmathesis-voice')
    const index = (await cache.keys()).find((r) => r.url.endsWith('.json'))!
    return ((await (await cache.match(index))!.json()) as { parts: number[] }).parts.length
  })
  await expect.poll(kept, { timeout: 20_000 }).toBe(parts + 1)
  requests.expectOnlySameOrigin(baseURL!)
  errors.expectNone()
})
