/**
 * The privacy statement in plain words (PLAN.md section 14, phase 10). Open
 * from the settings and before onboarding (`#/privacy`); every sentence must
 * stay true: docs/privacy.md is the same text with the facts it rests on.
 */
import { BackButton, Page, TopBar } from '../components/Page.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import styles from './PrivacyScreen.module.css'

const PARTS = ['short', 'stored', 'leaves', 'never', 'camera', 'delete', 'school'] as const

export function PrivacyScreen() {
  const t = useT()
  return (
    <Page width="narrow">
      <TopBar start={<BackButton to={{ name: 'settings' }} />} />
      <h1 className={styles.title}>{t('privacy.title')}</h1>
      {PARTS.map((part) => (
        <section key={part} className={styles.section} data-privacy={part}>
          <h2 className={styles.sectionTitle}>{t(`privacy.${part}.title` as MessageKey)}</h2>
          <p>{t(`privacy.${part}.body` as MessageKey)}</p>
        </section>
      ))}
    </Page>
  )
}
