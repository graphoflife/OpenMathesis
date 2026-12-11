/**
 * The world's views besides the map (docs/architecture/world.md): the list
 * view of places, people and stations, the money in the purse, and the
 * dialog panels: quest offers, the bag, a quest's thanks, talking to a person
 * or at a station.
 */
import { Check, Coins, DoorOpen, HandHeart, MessageCircle } from 'lucide-react'
import { formatMoney, localize, type Locale } from '@openmathesis/core'
import type { Toolkit } from '@openmathesis/pack-sdk'
import { Button } from '@openmathesis/ui'
import type { QuestStep, QuestTemplate, WorldState } from '@openmathesis/world'
import { useT } from '../i18n/I18nProvider.tsx'
import { ActivityView } from './Activity.tsx'
import { WORLD } from './content.ts'
import { ItemIcon } from './ItemIcon.tsx'
import { Asker } from './TaskView.tsx'
import styles from './World.module.css'

/** Someone or something to talk to: a station or a person. */
export type Target = { readonly kind: 'station' | 'npc'; readonly id: string }

export type Panel =
  | { readonly kind: 'talk'; readonly target: Target }
  | { readonly kind: 'offers' }
  | { readonly kind: 'inventory' }
  | { readonly kind: 'thanks'; readonly template: string }

type Translate = ReturnType<typeof useT>

export function panelTitle(panel: Panel | undefined, t: Translate, locale: Locale): string {
  if (!panel) return ''
  switch (panel.kind) {
    case 'offers':
      return t('world.offers')
    case 'inventory':
      return t('world.inventory')
    case 'thanks':
      return t('world.questDone')
    case 'talk': {
      const x =
        panel.target.kind === 'npc'
          ? WORLD.npcs.get(panel.target.id)
          : WORLD.stations.get(panel.target.id)
      return x ? localize(x.names, locale) : ''
    }
  }
}

/** The student's money. */
export function Purse({ rappen, locale }: { rappen: number; locale: Locale }) {
  return (
    <span className={styles.money} data-world-money={rappen}>
      <Coins aria-hidden="true" /> {formatMoney(rappen, locale)}
    </span>
  )
}

// The list view ------------------------------------------------------------------------------

export function ListView({
  world,
  locale,
  onEnter,
  onLeave,
  onTalk,
  isStep,
  goal,
}: {
  world: WorldState
  locale: Locale
  onEnter: (place: string) => void
  onLeave: () => void
  onTalk: (t: Target) => void
  isStep: (t: Target) => boolean
  /** The place of the quest's next step. */
  goal: string | undefined
}) {
  const t = useT()
  if (!world.place) {
    const places = [...WORLD.places.values()].filter((p) => p.region === world.region)
    return (
      <ul className={styles.list} aria-label={t('world.places')} data-world-list="places">
        {places.map((p) => (
          <li key={p.id}>
            <Button
              variant={p.id === goal ? 'primary' : 'secondary'}
              icon={<ItemIcon icon={p.icon} />}
              onClick={() => onEnter(p.id)}
              data-world-enter={p.id}
              {...(p.id === goal ? { 'data-world-goal': '' } : {})}
            >
              {localize(p.names, locale)}
            </Button>
          </li>
        ))}
      </ul>
    )
  }
  const stations = [...WORLD.stations.values()].filter((s) => s.place === world.place)
  const npcs = [...new Set(stations.flatMap((s) => (s.npc ? [s.npc] : [])))]
  return (
    <div className={styles.list} data-world-list="place">
      <ul aria-label={t('world.people')}>
        {npcs.map((id) => {
          const target: Target = { kind: 'npc', id }
          return (
            <li key={id}>
              <Button
                variant={isStep(target) ? 'primary' : 'secondary'}
                icon={<MessageCircle aria-hidden="true" />}
                onClick={() => onTalk(target)}
                data-world-talk={id}
                {...(isStep(target) ? { 'data-world-target': '' } : {})}
              >
                {localize(WORLD.npcs.get(id)!.names, locale)}
              </Button>
            </li>
          )
        })}
      </ul>
      <ul aria-label={t('world.stations')}>
        {stations.map((s) => {
          const target: Target = { kind: 'station', id: s.id }
          return (
            <li key={s.id}>
              <Button
                variant={isStep(target) ? 'primary' : 'secondary'}
                onClick={() => onTalk(target)}
                data-world-station={s.id}
                {...(isStep(target) ? { 'data-world-target': '' } : {})}
              >
                {localize(s.names, locale)}
              </Button>
            </li>
          )
        })}
      </ul>
      <Button
        variant="ghost"
        icon={<DoorOpen aria-hidden="true" />}
        onClick={onLeave}
        data-world-leave
      >
        {t('world.leave')}
      </Button>
    </div>
  )
}

// Dialog panels ---------------------------------------------------------------------------------

/**
 * A quest on offer. On the board the giver asks in a bubble and the place is
 * named; talking to the giver, the intro follows the title.
 */
function OfferItem({
  offer,
  toolkit,
  locale,
  atGiver = false,
  onStart,
}: {
  offer: QuestTemplate
  toolkit: Toolkit
  locale: Locale
  atGiver?: boolean
  onStart: (t: QuestTemplate) => void
}) {
  const t = useT()
  const intro = toolkit.msg(offer.intro.key)
  return (
    <li className={styles.offer} data-world-offer={offer.id}>
      {atGiver ? null : <Asker npc={WORLD.npcs.get(offer.giver)} lines={[intro]} />}
      <p className={atGiver ? undefined : styles.offerMeta}>
        <strong>{toolkit.msg(offer.title.key)}</strong>
        {atGiver
          ? ` — ${intro}`
          : ` · ${localize(WORLD.places.get(WORLD.npcPlace.get(offer.giver)!)!.names, locale)}`}
      </p>
      <Button
        icon={<HandHeart aria-hidden="true" />}
        onClick={() => onStart(offer)}
        data-world-start={offer.id}
      >
        {t('world.quest.start')}
      </Button>
    </li>
  )
}

export function OffersPanel({
  offers,
  current,
  toolkit,
  locale,
  onStart,
  onDrop,
}: {
  offers: readonly QuestTemplate[]
  current: QuestTemplate | undefined
  toolkit: Toolkit
  locale: Locale
  onStart: (t: QuestTemplate) => void
  onDrop: () => void
}) {
  const t = useT()
  if (current) {
    return (
      <div className={styles.panel}>
        <p>{t('world.quest.current', { title: toolkit.msg(current.title.key) })}</p>
        <Button variant="ghost" onClick={onDrop} data-world-drop>
          {t('world.quest.drop')}
        </Button>
      </div>
    )
  }
  return (
    <ul className={styles.offers}>
      {offers.map((o) => (
        <OfferItem key={o.id} offer={o} toolkit={toolkit} locale={locale} onStart={onStart} />
      ))}
    </ul>
  )
}

export function InventoryPanel({
  world,
  locale,
  atHome,
  onEat,
  onPlace,
  onTake,
}: {
  world: WorldState
  locale: Locale
  atHome: boolean
  onEat: (item: string) => void
  onPlace: (item: string) => void
  onTake: (index: number) => void
}) {
  const t = useT()
  const items = Object.entries(world.inventory)
  return (
    <div className={styles.panel}>
      {items.length === 0 ? <p>{t('world.inventory.empty')}</p> : null}
      <ul className={styles.items}>
        {items.map(([id, count]) => {
          const item = WORLD.items.get(id)
          if (!item) return null
          return (
            <li key={id} className={styles.itemRow} data-world-item={id}>
              <ItemIcon icon={item.icon} className={styles.itemIcon} />
              <span className={styles.grow}>
                {localize(item.names, locale)} × {count}
              </span>
              {item.edible ? (
                <Button variant="ghost" onClick={() => onEat(id)}>
                  {t('world.eat')}
                </Button>
              ) : null}
              {item.decor && atHome ? (
                <Button variant="ghost" onClick={() => onPlace(id)}>
                  {t('world.place')}
                </Button>
              ) : null}
            </li>
          )
        })}
      </ul>
      {atHome && world.room.length ? (
        <>
          <p className={styles.helperLabel}>{t('world.room')}</p>
          <ul className={styles.items}>
            {world.room.map((r, i) => {
              const item = WORLD.items.get(r.item)
              return item ? (
                <li key={i} className={styles.itemRow}>
                  <ItemIcon icon={item.icon} className={styles.itemIcon} />
                  <span className={styles.grow}>{localize(item.names, locale)}</span>
                  <Button variant="ghost" onClick={() => onTake(i)}>
                    {t('world.take')}
                  </Button>
                </li>
              ) : null
            })}
          </ul>
        </>
      ) : null}
      <p className={styles.note}>
        {t('world.earned', { money: formatMoney(world.earned, locale) })}
      </p>
    </div>
  )
}

export function ThanksPanel({
  template,
  toolkit,
  locale,
  onClose,
}: {
  template: QuestTemplate
  toolkit: Toolkit
  locale: Locale
  onClose: () => void
}) {
  const t = useT()
  const giver = WORLD.npcs.get(template.giver)
  return (
    <div className={styles.panel} data-world-thanks={template.id}>
      <Asker npc={giver} lines={[toolkit.msg(template.thanks.key)]} />
      <p>
        {t('world.reward', { money: formatMoney(template.reward.money, locale) })}
        {template.reward.items?.length
          ? ` ${template.reward.items
              .map((i) => `${i.count} × ${localize(WORLD.items.get(i.item)!.names, locale)}`)
              .join(', ')}`
          : ''}
      </p>
      <Button icon={<Check aria-hidden="true" />} onClick={onClose} data-world-thanks-close>
        {t('common.continue')}
      </Button>
    </div>
  )
}

export function TalkPanel({
  target,
  world,
  step,
  seed,
  offers,
  toolkit,
  locale,
  hasQuest,
  onStart,
  onStepDone,
  onMake,
  onGive,
  onBuy,
}: {
  target: Target
  world: WorldState
  step: QuestStep | undefined
  seed: string
  offers: readonly QuestTemplate[]
  toolkit: Toolkit
  locale: Locale
  hasQuest: boolean
  onStart: (t: QuestTemplate) => void
  onStepDone: () => void
  onMake: (recipe: string) => void
  onGive: (item: string, count: number) => void
  onBuy: (item: string, price: number) => void
}) {
  const t = useT()
  const npcId = target.kind === 'npc' ? target.id : WORLD.stations.get(target.id)?.npc
  const npc = npcId ? WORLD.npcs.get(npcId) : undefined
  const place =
    target.kind === 'station' ? WORLD.stations.get(target.id)?.place : WORLD.npcPlace.get(target.id)
  const forSale = [...WORLD.items.values()].filter((i) => place && i.sold?.includes(place))
  const greeting = npc ? toolkit.msg(npc.greeting.key) : undefined

  if (step?.kind === 'activity') {
    return (
      <div className={styles.panel}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <ActivityView activity={step.activity} seed={seed} toolkit={toolkit} onDone={onStepDone} />
      </div>
    )
  }
  if (step?.kind === 'make') {
    const r = WORLD.recipes.get(step.recipe)!
    const ready = r.inputs.every((i) => (world.inventory[i.item] ?? 0) >= i.count)
    return (
      <div className={styles.panel} data-world-make={r.id}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <ul className={styles.items}>
          {r.inputs.map((i) => {
            const item = WORLD.items.get(i.item)!
            const have = world.inventory[i.item] ?? 0
            return (
              <li key={i.item} className={styles.itemRow}>
                <ItemIcon icon={item.icon} className={styles.itemIcon} />
                <span className={styles.grow}>
                  {i.count} × {localize(item.names, locale)}
                </span>
                {have >= i.count ? <Check aria-label={t('world.have')} /> : null}
              </li>
            )
          })}
        </ul>
        <Button
          icon={<Check aria-hidden="true" />}
          onClick={() => onMake(r.id)}
          disabled={!ready}
          data-world-do-make
        >
          {t('world.make', { item: localize(WORLD.items.get(r.output.item)!.names, locale) })}
        </Button>
      </div>
    )
  }
  if (step?.kind === 'give') {
    const item = WORLD.items.get(step.item)!
    const ready = (world.inventory[step.item] ?? 0) >= step.count
    return (
      <div className={styles.panel}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <Button
          icon={<ItemIcon icon={item.icon} />}
          onClick={() => onGive(step.item, step.count)}
          disabled={!ready}
          data-world-do-give
        >
          {t('world.give', { item: localize(item.names, locale), count: step.count })}
        </Button>
      </div>
    )
  }
  return (
    <div className={styles.panel}>
      <Asker npc={npc} lines={greeting ? [greeting] : []} />
      {!hasQuest && offers.length ? (
        <ul className={styles.offers}>
          {offers.map((o) => (
            <OfferItem
              key={o.id}
              offer={o}
              toolkit={toolkit}
              locale={locale}
              atGiver
              onStart={onStart}
            />
          ))}
        </ul>
      ) : null}
      {forSale.length ? (
        <>
          <p className={styles.helperLabel}>{t('world.shop')}</p>
          <ul className={styles.items}>
            {forSale.map((i) => (
              <li key={i.id} className={styles.itemRow} data-world-sale={i.id}>
                <ItemIcon icon={i.icon} className={styles.itemIcon} />
                <span className={styles.grow}>
                  {localize(i.names, locale)} · {formatMoney(i.price, locale)}
                </span>
                <Button
                  variant="ghost"
                  onClick={() => onBuy(i.id, i.price)}
                  disabled={world.money < i.price}
                  data-world-buy={i.id}
                >
                  {t('world.buy')}
                </Button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  )
}
