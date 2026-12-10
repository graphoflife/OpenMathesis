/** Choosing topics of a subject, grouped by area, with a limit (session focus, goals, playlists). */
import { localize } from '@openmathesis/core'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { MAIN_SUBJECT, subjectContent } from '../learning/engine.ts'
import styles from './Codes.module.css'

export function TopicPicker({
  value,
  onChange,
  max,
  legend,
  years,
}: {
  value: readonly string[]
  onChange: (topics: string[]) => void
  max: number
  legend: string
  /** Only topics taught in this range of school years. */
  years?: readonly [number, number]
}) {
  const t = useT()
  const locale = useLocale()
  const full = value.length >= max
  return (
    <fieldset className={styles.picker}>
      <legend className={styles.legend}>{legend}</legend>
      <p className={styles.hint}>{t('codes.topicsMax', { count: max })}</p>
      {subjectContent(MAIN_SUBJECT).map(({ area, topics }) => {
        const shown = topics.filter(
          (topic) => !years || (topic.years[1] >= years[0] && topic.years[0] <= years[1]),
        )
        if (!shown.length) return null
        return (
          <div key={area.id} className={styles.area}>
            <h3 className={styles.areaTitle}>{localize(area.names, locale)}</h3>
            <ul role="list" className={styles.topicList}>
              {shown.map((topic) => {
                const checked = value.includes(topic.id)
                return (
                  <li key={topic.id}>
                    <label className={styles.topic}>
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={!checked && full}
                        onChange={(e) =>
                          onChange(
                            e.target.checked
                              ? [...value, topic.id]
                              : value.filter((id) => id !== topic.id),
                          )
                        }
                        data-topic={topic.id}
                      />
                      <span>{localize(topic.names, locale)}</span>
                      <span className={styles.years}>
                        {topic.years[0] === topic.years[1]
                          ? topic.years[0]
                          : `${topic.years[0]}–${topic.years[1]}`}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </fieldset>
  )
}
