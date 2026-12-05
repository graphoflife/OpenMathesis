/**
 * The teacher's classes (PLAN.md 10.1): add a class, open its dashboard.
 * Everything stays on this device.
 */
import { useState, type FormEvent } from 'react'
import { ArrowLeft, ChevronRight, Plus, Users } from 'lucide-react'
import { Button, IconButton, TextField } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { CLASS_NAME_MAX } from '../data/store.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import { goBack, navigate } from '../router.ts'
import styles from './Teacher.module.css'
import { useClasses } from './useClass.ts'

export function ClassesScreen() {
  const t = useT()
  const saveClass = useApp((s) => s.saveClass)
  const { list } = useClasses()
  const [name, setName] = useState('')

  async function create(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return
    const record = await saveClass({ name })
    navigate({ name: 'class', id: record.id })
  }

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'home' })}
          />
        }
      />
      <h1 className={styles.title}>{t('classes.title')}</h1>
      <p className={styles.intro}>{t('classes.intro')}</p>

      {list && list.length > 0 ? (
        <ul role="list" className={styles.cards} data-class-list>
          {list.map(({ record, students }) => (
            <li key={record.id}>
              <Link
                className={styles.card}
                route={{ name: 'class', id: record.id }}
                data-class={record.name}
              >
                <span className={styles.cardIcon}>
                  <Users aria-hidden="true" />
                </span>
                <span className={styles.cardText}>
                  <span className={styles.cardTitle}>{record.name}</span>
                  <span className={styles.cardHint}>
                    {t('classes.students', { count: students })}
                  </span>
                </span>
                <ChevronRight aria-hidden="true" className={styles.chevron} />
              </Link>
            </li>
          ))}
        </ul>
      ) : list ? (
        <p className={styles.empty}>{t('classes.empty')}</p>
      ) : null}

      <form className={styles.form} onSubmit={(e) => void create(e)}>
        <TextField
          label={t('classes.name')}
          hint={t('classes.nameHint')}
          value={name}
          maxLength={CLASS_NAME_MAX}
          onChange={(e) => setName(e.target.value)}
          data-class-name
        />
        <Button
          type="submit"
          icon={<Plus aria-hidden="true" />}
          disabled={!name.trim()}
          data-create-class
        >
          {t('classes.create')}
        </Button>
      </form>
    </Page>
  )
}
