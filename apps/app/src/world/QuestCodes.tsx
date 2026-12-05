/**
 * The teacher's quest code (docs/specs/quests.md section 8): a quest of the
 * world for the whole class, either with the same tasks for everyone (to
 * talk about them together) or with tasks that fit each student. Optional
 * class goal: how many quests the class finishes together. Lazy chunk.
 */
import { useMemo, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { localize, schoolYearLabel } from '@openmathesis/core'
import { CLASS_GOAL_PICTURES, type TeacherCode } from '@openmathesis/engine'
import { Button, ChoiceGroup } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { CodeDisplay } from '../teacher/CodeDisplay.tsx'
import type { CodeContext } from '../teacher/codes.ts'
import styles from '../teacher/Codes.module.css'
import { useCode } from '../teacher/useCode.ts'
import { WORLD, worldToolkit } from './content.ts'

const YEARS = ['all', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const
const GOALS = ['0', '10', '20', '30', '50'] as const

const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]!

export default function QuestCodes({ ctx }: { ctx: CodeContext }) {
  const t = useT()
  const locale = useLocale()
  const toolkit = useMemo(() => worldToolkit(locale), [locale])
  const [year, setYear] = useState<(typeof YEARS)[number]>('all')
  const templates = [...WORLD.quests.values()].filter(
    (q) => year === 'all' || (q.years[0] <= Number(year) && Number(year) <= q.years[1]),
  )
  const [template, setTemplate] = useState<string>(() => [...WORLD.quests.keys()][0]!)
  const [policy, setPolicy] = useState<'same' | 'own'>('own')
  const [goal, setGoal] = useState<(typeof GOALS)[number]>('0')
  const [seed, setSeed] = useState(newSeed)
  const chosen = WORLD.quests.has(template) ? template : templates[0]?.id
  const code: TeacherCode = {
    kind: 'Q',
    classId: ctx.classId,
    template: chosen ?? '',
    seed,
    policy,
    goal: Number(goal),
    picture: seed % CLASS_GOAL_PICTURES,
  }
  const text = useCode(code, ctx)

  return (
    <section className={styles.panel} data-panel="quests">
      <p className={styles.hint}>{t('codes.quest.intro')}</p>
      {text && chosen ? <CodeDisplay text={text} label={t('codes.tab.quests')} /> : null}
      <ChoiceGroup<'same' | 'own'>
        label={t('codes.quest.policy')}
        value={policy}
        onChange={setPolicy}
        layout="list"
        choices={[
          { value: 'own', label: t('codes.quest.own'), description: t('codes.quest.ownHint') },
          { value: 'same', label: t('codes.quest.same'), description: t('codes.quest.sameHint') },
        ]}
      />
      {policy === 'same' ? (
        <Button
          variant="ghost"
          icon={<RefreshCw aria-hidden="true" />}
          onClick={() => setSeed(newSeed())}
        >
          {t('codes.quest.other')}
        </Button>
      ) : null}
      <ChoiceGroup
        label={t('codes.quest.goal')}
        value={goal}
        onChange={setGoal}
        choices={GOALS.map((g) => ({ value: g, label: g === '0' ? t('codes.quest.noGoal') : g }))}
      />
      <ChoiceGroup
        label={t('codes.quest.year')}
        layout="grid"
        value={year}
        onChange={setYear}
        choices={YEARS.map((y) => ({
          value: y,
          label: y === 'all' ? t('codes.quest.allYears') : schoolYearLabel(Number(y), locale),
        }))}
      />
      <ChoiceGroup
        label={t('codes.quest.template')}
        layout="list"
        value={chosen ?? ''}
        onChange={setTemplate}
        choices={templates.map((q) => ({
          value: q.id,
          label: toolkit.msg(q.title.key),
          description: `${localize(WORLD.npcs.get(q.giver)!.names, locale)} · ${schoolYearLabel(q.years[0], locale)}–${schoolYearLabel(q.years[1], locale)}`,
        }))}
      />
    </section>
  )
}
