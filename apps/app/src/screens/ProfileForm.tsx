import { useState, type FormEvent } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { FIRST_SCHOOL_YEAR, LAST_SCHOOL_YEAR, schoolYearLabel } from '@openmathesis/core'
import { Avatar, Button, ChoiceGroup, IconButton, TextField } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { AVATAR_COLORS, PROFILE_NAME_MAX } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { cleanProfileName } from '../data/store.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { navigate } from '../router.ts'
import styles from './ProfileForm.module.css'

const YEARS = Array.from({ length: LAST_SCHOOL_YEAR - FIRST_SCHOOL_YEAR + 1 }, (_, i) =>
  String(FIRST_SCHOOL_YEAR + i),
)

/** Creates a student profile: name, school year, colour. */
export function ProfileForm({ onBack }: { onBack?: () => void }) {
  const t = useT()
  const locale = useLocale()
  const createProfile = useApp((s) => s.createProfile)
  const [name, setName] = useState('')
  const [year, setYear] = useState<string | undefined>(undefined)
  const [color, setColor] = useState(AVATAR_COLORS[0]?.hex ?? '#3e63dd')
  const [showErrors, setShowErrors] = useState(false)

  const cleanName = cleanProfileName(name)
  const valid = cleanName !== '' && year !== undefined

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!valid) {
      setShowErrors(true)
      return
    }
    await createProfile({ name: cleanName, schoolYear: Number(year), color, locale })
    // The new profile is active; show its home instead of the form again.
    navigate({ name: 'home' }, { replace: true })
  }

  return (
    <Page width="narrow">
      <TopBar
        start={
          onBack ? (
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              onClick={onBack}
            />
          ) : null
        }
      />
      <form className={styles.form} onSubmit={(e) => void submit(e)} noValidate>
        <header className={styles.header}>
          <Avatar name={cleanName || '?'} color={color} size="xl" className={styles.avatar} />
          <h1 className={styles.title}>{t('profile.create.title')}</h1>
          <p className={styles.subtitle}>{t('profile.create.subtitle')}</p>
        </header>

        <TextField
          label={t('profile.name.label')}
          hint={t('profile.name.hint')}
          error={showErrors && cleanName === '' ? t('profile.name.errorEmpty') : undefined}
          value={name}
          maxLength={PROFILE_NAME_MAX + 4}
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="next"
          onChange={(e) => setName(e.target.value)}
        />

        <ChoiceGroup
          label={t('profile.year.label')}
          value={year}
          onChange={setYear}
          layout="grid"
          choices={YEARS.map((y) => ({ value: y, label: schoolYearLabel(Number(y), locale) }))}
        />
        {showErrors && year === undefined ? (
          <p className={styles.error} role="alert">
            {t('profile.year.errorEmpty')}
          </p>
        ) : null}

        <ChoiceGroup
          label={t('profile.color.label')}
          value={color}
          onChange={setColor}
          layout="swatches"
          choices={AVATAR_COLORS.map((c) => ({
            value: c.hex,
            label: '',
            ariaLabel: t(`color.${c.name}`),
            swatch: c.hex,
          }))}
        />

        <Button type="submit" size="lg" fullWidth icon={<Check aria-hidden="true" />}>
          {t('profile.create.submit')}
        </Button>
      </form>
    </Page>
  )
}
