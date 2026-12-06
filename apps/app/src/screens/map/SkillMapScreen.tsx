/**
 * The skill map (PLAN.md section 12): the same levels as the overview, drawn
 * as the graph of prerequisites, one column per school year. Every node is a
 * link to its topic page; the lines are decoration, the links carry the
 * content in reading order (by year, then curriculum order).
 */
import type { CSSProperties } from 'react'
import { ArrowLeft } from 'lucide-react'
import { localize, subjectLevelOf, type SubjectDef } from '@openmathesis/core'
import { LEVELS } from '@openmathesis/engine'
import { subjectById } from '@openmathesis/subjects'
import { cx, IconButton } from '@openmathesis/ui'
import { LevelBadge, LevelIcon, levelLabel } from '../../components/LevelBadge.tsx'
import { Link } from '../../components/Link.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { getCurriculum, skillDef, subjectAreas } from '../../learning/engine.ts'
import { useProgress } from '../../learning/useProgress.ts'
import { goBack } from '../../router.ts'
import styles from './SkillMapScreen.module.css'

const COL_W = 200
const GAP_X = 56
const ROW_H = 64
const GAP_Y = 12
const HEAD_H = 48

interface Node {
  readonly id: string
  readonly topic: string
  readonly year: number
  readonly x: number
  readonly y: number
}

/** Columns by whole school year, rows in curriculum order. Pure, so the layout is testable. */
export function layoutMap(skills: readonly { id: string; topic: string; year: number }[]) {
  const years = [...new Set(skills.map((s) => Math.floor(s.year)))].sort((a, b) => a - b)
  const rows = new Map<number, number>()
  const nodes: Node[] = skills.map((s) => {
    const year = Math.floor(s.year)
    const row = rows.get(year) ?? 0
    rows.set(year, row + 1)
    return {
      ...s,
      year,
      x: years.indexOf(year) * (COL_W + GAP_X),
      y: HEAD_H + row * (ROW_H + GAP_Y),
    }
  })
  const width = Math.max(COL_W, years.length * (COL_W + GAP_X) - GAP_X)
  const height = HEAD_H + Math.max(1, ...rows.values()) * (ROW_H + GAP_Y)
  return { years, nodes, width, height }
}

/** A line from a prerequisite to a skill: right side to left side, or around the left within a year. */
function edgePath(from: Node, to: Node): string {
  const y1 = from.y + ROW_H / 2
  const y2 = to.y + ROW_H / 2
  if (from.x === to.x) {
    const bend = from.x - GAP_X / 2
    return `M ${from.x} ${y1} C ${bend} ${y1}, ${bend} ${y2}, ${to.x} ${y2}`
  }
  const x1 = from.x + COL_W
  const mid = (x1 + to.x) / 2
  return `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${to.x} ${y2}`
}

export function SkillMapScreen({ subject }: { subject: string }) {
  const def = subjectById(subject)
  if (!def) return <Redirect route={{ name: 'home' }} />
  return <SkillMap subject={def} />
}

function SkillMap({ subject }: { subject: SubjectDef }) {
  const t = useT()
  const locale = useLocale()
  const { summary, schoolYear } = useProgress()
  const curriculum = getCurriculum()
  const areas = new Set(subjectAreas(subject.id))
  // A subject with level labels (CEFR) has one column per level, keyed by its first year.
  const column = (year: number) =>
    subject.levels?.find((l) => Math.floor(year) >= l.years[0] && Math.floor(year) <= l.years[1])
      ?.years[0] ?? year
  const skills = curriculum.skillOrder
    .map((id) => curriculum.skills.get(id)!)
    .filter((info) => areas.has(info.area))
    .map((info) => ({ ...info, year: column(info.year) }))
  const { years, nodes, width, height } = layoutMap(skills)
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const edges = nodes.flatMap((node) =>
    curriculum.skills.get(node.id)!.prerequisites.flatMap((p) => {
      const from = byId.get(p)
      return from ? [{ key: `${p}>${node.id}`, from, to: node }] : []
    }),
  )
  const style = { '--surface-color': subject.color } as CSSProperties

  return (
    <div style={style} data-skill-map>
      <Page>
        <TopBar
          start={
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              variant="surface"
              onClick={() => goBack({ name: 'subject', id: subject.id })}
            />
          }
        />
        <h1 className={styles.title}>{t('map.title')}</h1>
        <p className={styles.hint}>{t('map.hint')}</p>
        <ul role="list" className={styles.legend} aria-label={t('map.legend')}>
          {LEVELS.map((level) => (
            <li key={level}>
              <LevelBadge level={level} />
            </li>
          ))}
          <li>
            <LevelBadge level="secure" inferred />
          </li>
        </ul>

        <div className={styles.scroller}>
          <div className={styles.canvas} style={{ width, height }}>
            <svg className={styles.edges} width={width} height={height} aria-hidden="true">
              {edges.map(({ key, from, to }) => (
                <path key={key} d={edgePath(from, to)} className={styles.edge} />
              ))}
            </svg>
            {years.map((year, column) => (
              <section key={year} aria-labelledby={`map-year-${year}`}>
                <h2
                  id={`map-year-${year}`}
                  className={cx(styles.year, year === schoolYear && styles.yours)}
                  style={{ left: column * (COL_W + GAP_X), width: COL_W }}
                >
                  {subjectLevelOf(subject, year) ?? t('math.practice.year', { year })}
                  {year === schoolYear ? (
                    <span className={styles.yoursTag}>{t('map.yours')}</span>
                  ) : null}
                </h2>
                <ul role="list" className={styles.nodes}>
                  {nodes
                    .filter((n) => n.year === year)
                    .map((node) => {
                      const sp = summary.skills[node.id]
                      const skill = skillDef(node.id)
                      if (!sp || !skill) return null
                      const name = localize(skill.names, locale)
                      return (
                        <li
                          key={node.id}
                          className={styles.nodeItem}
                          style={{ left: node.x, top: node.y, width: COL_W, height: ROW_H }}
                        >
                          <Link
                            route={{ name: 'topic', id: node.topic }}
                            className={cx(
                              styles.node,
                              styles[sp.later && sp.level === 'notStarted' ? 'later' : sp.level],
                              sp.inferred && styles.inferred,
                              sp.next && styles.next,
                            )}
                            data-map-skill={node.id}
                            data-level={sp.level}
                          >
                            <LevelIcon level={sp.level} later={sp.later} size={18} />
                            <span className={styles.nodeName}>{name}</span>
                            <span className="visually-hidden">{levelLabel(t, sp)}</span>
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Page>
    </div>
  )
}
