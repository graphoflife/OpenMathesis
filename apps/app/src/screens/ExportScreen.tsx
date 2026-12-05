/**
 * "My progress" (PLAN.md 10.1): one QR code for the teacher's device, the same
 * code as a file for learning from home, and in plain words what the code
 * carries and what it does not.
 */
import { useMemo, useState } from 'react'
import { ArrowLeft, Download, WifiOff } from 'lucide-react'
import { Button, IconButton, useToast } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { QrCode } from '../components/QrCode.tsx'
import type { Profile } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { dayToIso, formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { exportCode, exportFileName } from '../learning/exportCode.ts'
import { useLearner } from '../learning/useLearner.ts'
import { platform } from '../platform/index.ts'
import { goBack } from '../router.ts'
import styles from './ExportScreen.module.css'

export function ExportScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const { learner } = useLearner()
  const [now] = useState(() => Date.now())
  const code = useMemo(() => exportCode(profile, learner, now), [profile, learner, now])
  const day = localDay(now)

  async function save() {
    await platform.files.save(
      exportFileName(profile.name, dayToIso(day)),
      'text/plain',
      `${code}\n`,
    )
    toast.show(t('export.saved'))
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
      <h1 className={styles.title}>{t('export.title')}</h1>
      <p className={styles.intro}>{t('export.intro')}</p>

      <figure className={styles.card}>
        <div className={styles.qr}>
          <QrCode text={code} label={t('export.qrLabel')} />
        </div>
        <figcaption className={styles.caption}>
          <span className={styles.name}>{profile.name}</span>
          <span>{t('export.date', { date: formatDay(day, locale) })}</span>
        </figcaption>
      </figure>

      <p className={styles.offline}>
        <WifiOff aria-hidden="true" />
        <span>{t('export.offline')}</span>
      </p>

      <section className={styles.section}>
        <Button
          variant="secondary"
          icon={<Download aria-hidden="true" />}
          onClick={() => void save()}
          data-save
        >
          {t('export.save')}
        </Button>
        <p className={styles.hint}>{t('export.saveHint')}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('export.contents.title')}</h2>
        <ul className={styles.list}>
          <li>{t('export.contents.name', { name: profile.name })}</li>
          <li>{t('export.contents.activity')}</li>
          <li>{t('export.contents.topics')}</li>
          <li>{t('export.contents.attention')}</li>
        </ul>
        <p className={styles.hint}>{t('export.contents.not')}</p>
      </section>
    </Page>
  )
}
