/**
 * A task in the world (docs/specs/quests.md section 4): the person who asks,
 * the story line of the step, a helper for the situation's interaction
 * (coins, basket, scales), and the normal problem view with its input, help
 * and "Wie geht das?". The helper only types into the answer box; the answer
 * is checked by the normal checker.
 */
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { localize } from '@openmathesis/core'
import {
  generateInstance,
  type AnyGenerator,
  type Instance,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { avatarFromSeed } from '@openmathesis/pack-themes-default'
import { Button, Card } from '@openmathesis/ui'
import type { Interaction, NpcDef } from '@openmathesis/world'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import type { ProblemResult } from '../learning/engine.ts'
import { AvatarFigure } from '../personal/AvatarFigure.tsx'
import { ProblemView } from '../screens/practice/ProblemView.tsx'
import { ItemIcon } from './ItemIcon.tsx'
import { WORLD } from './content.ts'
import styles from './World.module.css'

export function Asker({ npc, lines }: { npc?: NpcDef | undefined; lines: readonly string[] }) {
  const locale = useLocale()
  return (
    <div className={styles.asker} data-asker={npc?.id}>
      <AvatarFigure spec={npc?.look ?? avatarFromSeed(npc?.id ?? 'world')} size="lg" />
      <div className={styles.bubble}>
        {npc ? <strong className={styles.npcName}>{localize(npc.names, locale)}</strong> : null}
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
    </div>
  )
}

/** Coins and notes in rappen, as the Swiss money a student handles. */
const MONEY = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000] as const

function francs(rappen: number, toolkit: Toolkit): string {
  return toolkit.num(
    rappen / 100,
    rappen % 100 ? { minFractionDigits: 2, maxFractionDigits: 2 } : {},
  )
}

function Helper({
  interaction,
  thing,
  toolkit,
  onFill,
}: {
  interaction: Interaction
  thing?: string | undefined
  toolkit: Toolkit
  onFill: (text: string) => void
}) {
  const t = useT()
  const [value, setValue] = useState(0)
  const set = (v: number, text: string) => {
    setValue(v)
    onFill(text)
  }
  if (interaction === 'pay') {
    return (
      <Card padding="sm" className={styles.helper} data-helper="pay">
        <p className={styles.helperLabel}>{t('world.pay.label')}</p>
        <div className={styles.coins}>
          {MONEY.map((m) => (
            <button
              key={m}
              type="button"
              className={m >= 1000 ? styles.bill : styles.coin}
              onClick={() => set(value + m, francs(value + m, toolkit))}
              data-coin={m}
            >
              {m >= 100 ? toolkit.num(m / 100) : `${m}`}
              <span className={styles.coinUnit}>{m >= 100 ? 'Fr.' : 'Rp.'}</span>
            </button>
          ))}
        </div>
        <div className={styles.helperRow}>
          <span className={styles.total} data-pay-total={value}>
            Fr. {francs(value, toolkit)}
          </span>
          <Button
            variant="ghost"
            icon={<RotateCcw aria-hidden="true" />}
            onClick={() => set(0, '')}
          >
            {t('world.pay.reset')}
          </Button>
        </div>
      </Card>
    )
  }
  if (interaction === 'pick') {
    const item = thing ? WORLD.items.get(thing) : undefined
    return (
      <Card padding="sm" className={styles.helper} data-helper="pick">
        <p className={styles.helperLabel}>{t('world.pick.label')}</p>
        <div className={styles.basket} aria-hidden="true">
          {Array.from({ length: Math.min(value, 60) }, (_, i) => (
            <ItemIcon key={i} icon={item?.icon ?? 'box'} className={styles.basketItem} />
          ))}
        </div>
        <div className={styles.helperRow}>
          <Button
            variant="secondary"
            icon={<Minus aria-hidden="true" />}
            onClick={() => set(Math.max(0, value - 1), String(Math.max(0, value - 1)))}
            disabled={value === 0}
          >
            {t('world.pick.less')}
          </Button>
          <span className={styles.total} data-pick-count={value}>
            {value}
          </span>
          <Button
            variant="secondary"
            icon={<Plus aria-hidden="true" />}
            onClick={() => set(value + 1, String(value + 1))}
            data-pick-add
          >
            {t('world.pick.more')}
          </Button>
        </div>
      </Card>
    )
  }
  if (interaction === 'weigh' || interaction === 'pour' || interaction === 'measure') {
    const steps = [1, 10, 100]
    return (
      <Card padding="sm" className={styles.helper} data-helper={interaction}>
        <p className={styles.helperLabel}>{t(`world.${interaction}.label`)}</p>
        <div className={styles.helperRow}>
          {steps.map((s) => (
            <Button
              key={`-${s}`}
              variant="ghost"
              onClick={() => set(Math.max(0, value - s), String(Math.max(0, value - s)))}
            >
              −{s}
            </Button>
          ))}
          <span className={styles.total}>
            {toolkit.num(value)} {thing ?? ''}
          </span>
          {steps.map((s) => (
            <Button key={`+${s}`} variant="ghost" onClick={() => set(value + s, String(value + s))}>
              +{s}
            </Button>
          ))}
        </div>
      </Card>
    )
  }
  return null
}

export function TaskView({
  gen,
  level,
  seed,
  interaction,
  thing,
  asker,
  lines,
  toolkit,
  onSettled,
  onNext,
}: {
  gen: AnyGenerator
  level: number
  seed: string
  interaction: Interaction
  thing?: string | undefined
  asker?: NpcDef | undefined
  lines: readonly string[]
  toolkit: Toolkit
  onSettled: (result: ProblemResult, instance: Instance) => void
  onNext: () => void
}) {
  const instance = useMemo(() => generateInstance(gen, level, seed), [gen, level, seed])
  const [fill, setFill] = useState<{ text: string; n: number } | undefined>()
  return (
    <ProblemView
      key={seed}
      gen={gen}
      instance={instance}
      toolkit={toolkit}
      {...(fill ? { fill } : {})}
      before={
        <>
          <Asker npc={asker} lines={lines} />
          <Helper
            interaction={interaction}
            thing={thing}
            toolkit={toolkit}
            onFill={(text) => setFill((f) => ({ text, n: (f?.n ?? 0) + 1 }))}
          />
        </>
      }
      onSettled={(r) => onSettled(r, instance)}
      onNext={onNext}
    />
  )
}
