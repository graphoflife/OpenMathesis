import type { SubjectDef } from '@openmathesis/core'
import { isSubjectAvailable } from '../content.ts'
import { navigate } from '../router.ts'
import { useFlood } from './Flood.tsx'
import { SubjectTile } from './SubjectTile.tsx'
import styles from './SubjectGrid.module.css'

/** The coloured subject tiles. Tapping one floods the screen with its colour and opens it. */
export function SubjectGrid({
  subjects,
  label,
  featureAvailable = true,
}: {
  subjects: readonly SubjectDef[]
  /** Accessible name of the list. */
  label: string
  /** Show subjects with content as large featured tiles. */
  featureAvailable?: boolean
}) {
  const flood = useFlood()
  const open = (subject: SubjectDef, from: DOMRect) =>
    flood(subject.color, from, () => navigate({ name: 'subject', id: subject.id }))

  return (
    <ul role="list" className={styles.grid} aria-label={label}>
      {subjects.map((subject) => {
        const available = isSubjectAvailable(subject.id)
        const featured = featureAvailable && available
        return (
          <li key={subject.id} className={featured ? styles.featured : undefined}>
            <SubjectTile
              subject={subject}
              available={available}
              featured={featured}
              onOpen={open}
            />
          </li>
        )
      })}
    </ul>
  )
}
