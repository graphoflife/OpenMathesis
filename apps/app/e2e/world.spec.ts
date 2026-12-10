import { expect, test, type Page } from '@playwright/test'
import {
  LANGUAGE_BUTTON,
  onboardStudent,
  PROTOTYPES,
  TEACHER_ROLE,
  watchErrors,
} from './helpers.ts'

// The village is a prototype, built only with VITE_PROTOTYPES=1 (src/prototypes.ts).
test.skip(!PROTOTYPES, 'the village world is switched off')

/** The quest ids on the board. */
async function offers(page: Page): Promise<string[]> {
  await page.locator('[data-world-offers]').click()
  const ids = await page
    .locator('[data-world-offer]')
    .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.worldOffer!))
  return ids
}

/** Answers tried in turn: numbers and the comparison signs. */
const TRIES = ['0', '<', '1', '>', '=', '2', '3', '10']

/**
 * Ends the problem on screen with whatever answer: after two misses the
 * worked solution shows and the quest goes on (nothing is lost, quests.md
 * section 4). Answers the problem cannot take leave "Prüfen" disabled.
 */
async function settle(page: Page) {
  const next = page.getByRole('button', { name: 'Weiter', exact: true })
  const check = page.getByRole('button', { name: 'Prüfen' })
  const options = page.getByRole('radiogroup', { name: 'Wähle eine Antwort' })
  for (let i = 0; i < 16 && !(await next.isVisible()); i++) {
    if (await options.isVisible()) {
      await options
        .getByRole('radio')
        .nth(i % 4)
        .click()
    } else {
      const boxes = await page.getByRole('textbox').all()
      for (const box of boxes) if (await box.isEditable()) await box.fill(TRIES[i % TRIES.length]!)
    }
    if (!(await check.isEnabled())) continue
    await check.click()
    await expect(next.or(page.locator('[data-feedback]')).first()).toBeVisible()
  }
  await next.click()
}

/** Plays the current quest to its end through the list view (keyboard and screen readers). */
async function playQuest(page: Page) {
  for (let i = 0; i < 60; i++) {
    if (await page.locator('[data-world-thanks]').isVisible()) {
      await page.locator('[data-world-thanks-close]').click()
      return
    }
    if (await page.locator('[data-asker] ~ * [data-prompt], [data-prompt]').first().isVisible()) {
      await settle(page)
      continue
    }
    const dialog = page.getByRole('dialog')
    if (await dialog.isVisible()) {
      const order = dialog.locator('[data-activity="order"]')
      if (await order.isVisible()) {
        const n = await order.locator('[data-order-item]').count()
        for (let k = 0; k < n; k++) await order.locator(`[data-order-item="${k}"]`).click()
        await order.locator('[data-activity-done]').click()
        continue
      }
      const match = dialog.locator('[data-activity="match"]')
      if (await match.isVisible()) {
        const n = await match.locator('[data-match]').count()
        for (let k = 0; k < n; k++)
          await match.locator(`[data-match="${k}"]`).selectOption(String(k))
        await match.locator('[data-match-check]').click()
        await match.locator('[data-activity-done]').click()
        continue
      }
      for (const action of ['[data-world-do-make]', '[data-world-do-give]']) {
        if (await dialog.locator(action).isVisible()) {
          await expect(dialog.locator(action)).toBeEnabled()
          await dialog.locator(action).click()
        }
      }
      continue
    }
    const target = page.locator('[data-world-target]').first()
    const goal = page.locator('[data-world-goal]')
    if (await target.isVisible()) await target.click()
    else if (await goal.isVisible()) await goal.click()
    else await page.locator('[data-world-leave]').click()
  }
  throw new Error('quest not finished')
}

test('year 2 and year 5 get quests of their own, and a quest is played to its end', async ({
  page,
  browser,
}) => {
  test.slow()
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 2 })
  await page.locator('[data-link="world"]').click()
  await expect(page.locator('[data-world-place="village.region"]')).toBeVisible()
  const young = await offers(page)
  expect(young).toHaveLength(3)

  const other = await browser.newPage()
  await onboardStudent(other, { year: 5 })
  await other.goto('/#/world')
  expect(await offers(other)).not.toEqual(young)
  await other.close()

  // The math overview before the quest.
  await page.getByRole('button', { name: 'Schliessen' }).click()
  await page.goto('/#/subject/math')
  await expect(page.locator('[data-area]').first()).toBeVisible()
  const before = await page.locator('main').innerText()

  await page.goto('/#/world')
  await page.locator('[data-world-offers]').click()
  await page.locator(`[data-world-start="${young[0]}"]`).click()
  await expect(page.locator('[data-world-quest]')).toHaveAttribute('data-world-quest', young[0]!)
  await page.locator('[data-world-view="list"]').click()
  await playQuest(page)
  await expect(page.locator('[data-world-quest]')).toHaveAttribute('data-world-quest', '')
  expect(
    Number(await page.locator('[data-world-money]').first().getAttribute('data-world-money')),
  ).toBeGreaterThan(0)

  // The tasks were attempts like in the feed: the overview changed.
  await page.goto('/#/subject/math')
  await expect(page.locator('[data-area]').first()).toBeVisible()
  await expect(page.locator('main')).not.toHaveText(before)
  errors.expectNone()
})

test('walking on the map: keys, a click on a door, the way back out', async ({ page }) => {
  const errors = watchErrors(page)
  await onboardStudent(page, { year: 3 })
  await page.goto('/#/world')
  const map = page.locator('[data-world-map]')
  await expect(map).toHaveAttribute('data-at', /\d+,\d+/)
  const start = await map.getAttribute('data-at')
  await map.focus()
  await page.keyboard.press('d')
  await page.keyboard.press('ArrowRight')
  await expect(map).not.toHaveAttribute('data-at', start!)

  // The list view and the map show the same world: enter the shop, leave it again.
  await page.locator('[data-world-view="list"]').click()
  await page.locator('[data-world-enter="village.shop"]').click()
  await expect(page.locator('[data-world-place="village.shop"]')).toBeVisible()
  await page.locator('[data-world-talk="village.npc.ruedi"]').click()
  await expect(page.getByRole('dialog')).toContainText('Ruedi')
  await page.getByRole('button', { name: 'Schliessen' }).click()
  await page.locator('[data-world-leave]').click()
  await expect(page.locator('[data-world-place="village.region"]')).toBeVisible()

  // A tap or click on a cell walks there (pointer events: mouse and touch).
  await page.locator('[data-world-view="map"]').click()
  // The map mounts again after the list view: wait for its position before reading it.
  await expect(map).toHaveAttribute('data-at', /\d+,\d+/)
  const before = await map.getAttribute('data-at')
  const box = (await map.boundingBox())!
  await map.click({ position: { x: box.width / 2 + 40, y: box.height / 2 } })
  await expect(map).not.toHaveAttribute('data-at', before!)
  errors.expectNone()
})

test('a teacher quest code starts the same quest on the student device', async ({
  browser,
  page: student,
}) => {
  const errors = watchErrors(student)
  const teacher = await browser.newPage()
  await teacher.goto('/')
  await teacher.getByRole('button', { name: LANGUAGE_BUTTON['de-CH'] }).click()
  await teacher.getByRole('button', { name: TEACHER_ROLE['de-CH'] }).click()
  await teacher.goto('/#/classes')
  await teacher.locator('[data-class-name]').fill('3a')
  await teacher.locator('[data-create-class]').click()
  await teacher.locator('[data-codes]').click()
  await teacher.getByRole('radio', { name: 'Quest', exact: true }).first().check({ force: true })
  await expect(teacher.locator('[data-panel="quests"]')).toBeVisible()
  await teacher.getByRole('radio', { name: 'Gleich für alle' }).check({ force: true })
  await teacher.getByRole('radio', { name: 'Frische Eier' }).check({ force: true })
  const figure = teacher.locator('[data-teacher-code]')
  await expect(figure).toHaveAttribute('data-teacher-code', /^OM1:Q/)
  const code = (await figure.getAttribute('data-teacher-code'))!

  await onboardStudent(student, { year: 2 })
  await student.goto('/#/code')
  await student.locator('[data-join-typed]').fill(code)
  await student.locator('[data-join-read]').click()
  await expect(student.locator('[data-join-kind="Q"]')).toBeVisible()
  await student.locator('[data-join-apply]').click()
  await expect(student.locator('[data-world-quest]')).toHaveAttribute(
    'data-world-quest',
    'village.quest.fresh-eggs',
  )
  errors.expectNone()
})
