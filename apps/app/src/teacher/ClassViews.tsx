/**
 * The three views of a class (ClassScreen, PLAN.md 10.1): the grid of
 * students × topics, what the class needs, and group suggestions.
 */
import { useMemo } from 'react'
import { AlertTriangle, Flag, LifeBuoy, Moon } from 'lucide-react'
import {
  classView,
  groupSuggestions,
  type ClassGrid,
  type ScannedStudent,
} from '@openmathesis/engine'
import { cx } from '@openmathesis/ui'
import { RichText } from '@openmathesis/widgets'
import { LevelIcon, levelLabel } from '../components/LevelBadge.tsx'
import { Link } from '../components/Link.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { getCodecIndex } from '../learning/exportCode.ts'
import { misconceptionExample } from './misconceptions.ts'
import { skillName, topicName } from './names.ts'
import styles from './Teacher.module.css'

export const REASON_KEYS = {
  parked: 'reason.parked',
  stuck: 'reason.stuck',
  shaky: 'reason.shaky',
  misconception: 'reason.misconception',
} as const satisfies Record<string, MessageKey>

export function GridView({ classId, grid }: { classId: string; grid: ClassGrid }) {
  const t = useT()
  const locale = useLocale()
  return (
    <section className={styles.section} data-view="grid">
      <p className={styles.hint}>{t('grid.sorted')}</p>
      <div className={styles.gridWrap}>
        <table className={styles.grid}>
          <caption>{t('grid.caption')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('class.reportName')}</th>
              {grid.topics.map((topic) => (
                <th key={topic} scope="col" title={topicName(topic, locale)}>
                  <span className={styles.topicHead}>{topicName(topic, locale)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.rows.map((row) => (
              <tr key={row.id} data-row={row.name}>
                <th scope="row">
                  <Link
                    className={styles.rowLink}
                    route={{ name: 'classStudent', classId, student: row.id }}
                  >
                    <span>{row.name}</span>
                    <span className={styles.marks}>
                      {row.attention > 0 ? (
                        <Flag
                          size={16}
                          aria-label={t('grid.attention', { count: row.attention })}
                          role="img"
                        />
                      ) : null}
                      {row.inactive ? (
                        <Moon size={16} aria-label={t('grid.inactive')} role="img" />
                      ) : null}
                      {!row.readable ? (
                        <AlertTriangle size={16} aria-label={t('grid.otherVersion')} role="img" />
                      ) : null}
                    </span>
                  </Link>
                </th>
                {grid.topics.map((topic) => {
                  const cell = row.topics[topic]
                  if (!cell) {
                    return (
                      <td key={topic}>
                        <span className={styles.hint} aria-label={t('grid.notInCode')}>
                          ·
                        </span>
                      </td>
                    )
                  }
                  const struggling = cell.success === 1
                  const help = cell.help === 3
                  const words = [
                    levelLabel(t, { level: cell.level, inferred: cell.inferred }),
                    struggling ? t('grid.struggling') : '',
                    help ? t('grid.help') : '',
                  ].filter(Boolean)
                  return (
                    <td key={topic}>
                      <span
                        className={cx(
                          styles.cell,
                          styles[cell.level],
                          cell.inferred && styles.inferred,
                          (struggling || help) && styles.struggling,
                        )}
                        role="img"
                        aria-label={`${topicName(topic, locale)}: ${words.join(', ')}`}
                        title={words.join(', ')}
                        data-level={cell.level}
                      >
                        <LevelIcon level={cell.level} size={16} />
                        {struggling || help ? (
                          <span className={styles.flag} aria-hidden="true">
                            {help ? <LifeBuoy size={10} /> : <AlertTriangle size={10} />}
                          </span>
                        ) : null}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.legend}>
        <span className={styles.legendItem}>
          <Flag size={16} aria-hidden="true" /> {t('student.attention')}
        </span>
        <span className={styles.legendItem}>
          <AlertTriangle size={16} aria-hidden="true" /> {t('grid.struggling')}
        </span>
        <span className={styles.legendItem}>
          <LifeBuoy size={16} aria-hidden="true" /> {t('grid.help')}
        </span>
        <span className={styles.legendItem}>
          <Moon size={16} aria-hidden="true" /> {t('grid.inactive')}
        </span>
      </p>
    </section>
  )
}

function Names({ ids, students }: { ids: readonly string[]; students: readonly ScannedStudent[] }) {
  const byId = new Map(students.map((s) => [s.id, s.name]))
  return (
    <ul role="list" className={styles.names}>
      {ids.map((id) => (
        <li key={id} className={styles.name}>
          {byId.get(id) ?? id}
        </li>
      ))}
    </ul>
  )
}

export function NeedsView({ students }: { students: readonly ScannedStudent[] }) {
  const t = useT()
  const locale = useLocale()
  const view = useMemo(() => classView(getCodecIndex(), students), [students])
  return (
    <>
      <section className={styles.section} data-view="needs">
        <h2 className={styles.sectionTitle}>{t('needs.title')}</h2>
        <p className={styles.hint}>{t('needs.intro')}</p>
        {view.topics.length ? (
          <ul role="list" className={styles.list}>
            {view.topics.map((need) => (
              <li key={need.topic} className={styles.item} data-need={need.topic}>
                <span className={styles.itemTitle}>{topicName(need.topic, locale)}</span>
                <span className={styles.itemLine}>
                  {[
                    need.struggling.length
                      ? t('needs.struggling', { count: need.struggling.length })
                      : '',
                    need.help.length ? t('needs.help', { count: need.help.length }) : '',
                    t('needs.notYet', { count: need.notYet, total: need.students }),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
                <Names ids={[...new Set([...need.struggling, ...need.help])]} students={students} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{t('needs.none')}</p>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('needs.misconceptions')}</h2>
        {view.misconceptions.length ? (
          <ul role="list" className={styles.list}>
            {view.misconceptions.map((m) => {
              const example = misconceptionExample(m.skill, m.bug, locale)
              return (
                <li key={`${m.skill}|${m.bug}`} className={styles.item}>
                  <span className={styles.itemTitle}>{skillName(m.skill, locale)}</span>
                  {example ? (
                    <div className={styles.example}>
                      <span>{t('needs.example')}</span>
                      <RichText text={example.text} as="p" />
                    </div>
                  ) : null}
                  <Names ids={m.students} students={students} />
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={styles.empty}>{t('needs.noMisconceptions')}</p>
        )}
      </section>

      {view.skills.length ? (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('needs.skills')}</h2>
          <ul role="list" className={styles.list}>
            {view.skills.map((s) => (
              <li key={s.skill} className={styles.item}>
                <span className={styles.itemTitle}>{skillName(s.skill, locale)}</span>
                <span className={styles.itemLine}>
                  {s.reasons.map((r) => t(REASON_KEYS[r])).join(' · ')}
                </span>
                <Names ids={s.students} students={students} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}

export function GroupsView({ students }: { students: readonly ScannedStudent[] }) {
  const t = useT()
  const locale = useLocale()
  const groups = useMemo(() => groupSuggestions(getCodecIndex(), students), [students])
  return (
    <section className={styles.section} data-view="groups">
      <h2 className={styles.sectionTitle}>{t('groups.title')}</h2>
      <p className={styles.hint}>{t('groups.intro')}</p>
      {groups.length ? (
        <ul role="list" className={styles.list}>
          {groups.map((g) => (
            <li key={`${g.kind}|${g.id}`} className={styles.item} data-group={g.id}>
              <span className={styles.itemTitle}>
                {g.kind === 'skill' ? skillName(g.id, locale) : topicName(g.id, locale)}
              </span>
              <Names ids={g.students} students={students} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{t('groups.none')}</p>
      )}
    </section>
  )
}
