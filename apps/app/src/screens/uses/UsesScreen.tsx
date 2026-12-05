/**
 * "Where maths is used" (PLAN.md section 12): pick an area of life or work and
 * see the situations and the topics they need, for curiosity and for career
 * choice in years 7–9. It reads the same "Wozu?" cards as the topic pages.
 */
import type { CSSProperties } from 'react'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { localize } from '@openmathesis/core'
import { USE_FIELDS, type UseDef, type UseField } from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { IconButton } from '@openmathesis/ui'
import { Link } from '../../components/Link.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { topicDef } from '../../learning/engine.ts'
import { subjectUses } from '../../learning/packContent.ts'
import { goBack, navigate } from '../../router.ts'
import { FieldIcon } from './fields.tsx'
import { UseCardView } from './UseCardView.tsx'
import styles from './Uses.module.css'

export function UsesScreen({
  subject: id,
  field,
}: {
  subject: string
  field?: string | undefined
}) {
  const t = useT()
  const locale = useLocale()
  const subject = subjectById(id)
  if (!subject) return <Redirect route={{ name: 'home' }} />
  const uses = subjectUses(subject.id)
  const fields = USE_FIELDS.filter((f) => uses.some((u) => u.field === f))
  const current = fields.find((f) => f === field)
  const style = { '--surface-color': subject.color } as CSSProperties

  return (
    <div style={style} data-uses={subject.id}>
      <Page width="narrow">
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
        <h1 className={styles.title}>{t('uses.title')}</h1>
        <p className={styles.hint}>{t('uses.hint')}</p>

        {fields.length === 0 ? (
          <p className={styles.hint}>{t('uses.empty')}</p>
        ) : (
          <ul role="list" className={styles.fields} aria-label={t('uses.fields')}>
            {fields.map((f) => (
              <li key={f}>
                <button
                  type="button"
                  className={styles.field}
                  aria-pressed={f === current}
                  onClick={() =>
                    navigate(
                      f === current
                        ? { name: 'uses', subject: subject.id }
                        : { name: 'uses', subject: subject.id, field: f },
                      { replace: true },
                    )
                  }
                  data-field={f}
                >
                  <FieldIcon field={f} size={20} />
                  <span>{t(`uses.field.${f}`)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {current ? <FieldUses field={current} uses={uses} locale={locale} /> : null}
      </Page>
    </div>
  )
}

/** The cards of one field, grouped by topic, each group with a link to its topic. */
function FieldUses({
  field,
  uses,
  locale,
}: {
  field: UseField
  uses: readonly UseDef[]
  locale: ReturnType<typeof useLocale>
}) {
  const t = useT()
  const inField = uses.filter((u) => u.field === field)
  const topicIds = [...new Set(inField.map((u) => u.topic))]
  return (
    <section aria-labelledby="field-title" className={styles.section}>
      <h2 id="field-title" className={styles.sectionTitle}>
        {t(`uses.field.${field}`)}
      </h2>
      {topicIds.map((id) => {
        const topic = topicDef(id)
        if (!topic) return null
        return (
          <div key={id} className={styles.group}>
            <Link className={styles.topicLink} route={{ name: 'topic', id }} data-topic={id}>
              <TopicIcon icon={topic.icon} size={22} />
              <span>{localize(topic.names, locale)}</span>
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
            {inField
              .filter((u) => u.topic === id)
              .map((use) => (
                <UseCardView key={use.id} use={use} locale={locale} />
              ))}
          </div>
        )
      })}
    </section>
  )
}
