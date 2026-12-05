import { useState } from 'react'
import { ArrowLeft, ChevronRight, GraduationCap, Presentation } from 'lucide-react'
import { LOCALES, LOCALE_INFO, type Locale } from '@openmathesis/core'
import { IconButton, Pill } from '@openmathesis/ui'
import { Logo } from '../components/Logo.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { Link } from '../components/Link.tsx'
import styles from './Onboarding.module.css'

/** "Welcome" in the five app languages, shown before a language is chosen. */
const WELCOME = ['Willkommen', 'Bienvenue', 'Benvenuti', 'Bainvegni', 'Welcome']

/**
 * First start: choose the language, then the role. Students continue to the
 * profile form (shown by App because the role is student and there is no profile).
 */
export function Onboarding() {
  const [step, setStep] = useState<'language' | 'role'>('language')
  return step === 'language' ? (
    <LanguageStep onDone={() => setStep('role')} />
  ) : (
    <RoleStep onBack={() => setStep('language')} />
  )
}

function LanguageStep({ onDone }: { onDone: () => void }) {
  const t = useT()
  const setDeviceLocale = useApp((s) => s.setDeviceLocale)
  const choose = async (locale: Locale) => {
    await setDeviceLocale(locale)
    onDone()
  }
  return (
    <Page width="narrow" className={styles.page}>
      <div className={styles.welcome}>
        <Logo size={88} />
        <p className={styles.welcomeWords} aria-hidden="true">
          {WELCOME.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </p>
        <h1 className={styles.title}>{t('onboarding.language.title')}</h1>
      </div>
      <ul role="list" className={styles.languages}>
        {LOCALES.map((locale) => (
          <li key={locale}>
            <button
              type="button"
              className={styles.language}
              lang={LOCALE_INFO[locale].intlTag}
              onClick={() => void choose(locale)}
            >
              <span className={styles.languageName}>{LOCALE_INFO[locale].nativeName}</span>
              {LOCALE_INFO[locale].beta ? <Pill tone="warning">{t('common.beta')}</Pill> : null}
              <ChevronRight className={styles.chevron} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{t('onboarding.language.betaNote')}</p>
      <p className={styles.note}>
        <Link route={{ name: 'privacy' }} className={styles.link} data-link="privacy">
          {t('privacy.link')}
        </Link>
      </p>
    </Page>
  )
}

function RoleStep({ onBack }: { onBack: () => void }) {
  const t = useT()
  const setRole = useApp((s) => s.setRole)
  return (
    <Page width="narrow" className={styles.page}>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={onBack}
          />
        }
      />
      <h1 className={styles.title}>{t('onboarding.role.title')}</h1>
      <div className={styles.roles}>
        <button
          type="button"
          className={`${styles.role} ${styles.roleStudent}`}
          onClick={() => void setRole('student')}
        >
          <GraduationCap className={styles.roleIcon} aria-hidden="true" />
          <span className={styles.roleLabel}>{t('onboarding.role.student')}</span>
          <span className={styles.roleHint}>{t('onboarding.role.studentHint')}</span>
        </button>
        <button
          type="button"
          className={`${styles.role} ${styles.roleTeacher}`}
          onClick={() => void setRole('teacher')}
        >
          <Presentation className={styles.roleIcon} aria-hidden="true" />
          <span className={styles.roleLabel}>{t('onboarding.role.teacher')}</span>
          <span className={styles.roleHint}>{t('onboarding.role.teacherHint')}</span>
        </button>
      </div>
    </Page>
  )
}
