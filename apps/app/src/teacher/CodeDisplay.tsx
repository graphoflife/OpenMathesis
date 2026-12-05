/**
 * A teacher code as the class sees it (PLAN.md 10.1): the QR code and its
 * check animal side by side, the short typed code for devices without a
 * camera, and a full-screen view for the projector.
 */
import { useMemo, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { Button, IconButton } from '@openmathesis/ui'
import { CheckAnimal } from '../components/CheckAnimal.tsx'
import { QrCode } from '../components/QrCode.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { animalOf } from './codes.ts'
import styles from './Codes.module.css'

export function CodeDisplay({
  text,
  label,
  short,
}: {
  text: string
  /** What the code is, for the QR code's label ("Lektion: 20 Minuten"). */
  label: string
  short?: string
}) {
  const t = useT()
  const animal = useMemo(() => animalOf(text), [text])
  const [full, setFull] = useState(false)

  const content = (
    <>
      <div className={styles.qr}>
        <QrCode text={text} label={label} />
      </div>
      <div className={styles.check}>
        <CheckAnimal animal={animal} label={t('codes.animal')} />
        {short ? (
          <p className={styles.short}>
            <span>{t('codes.short')}</span>
            <strong data-short-code>{short}</strong>
          </p>
        ) : null}
      </div>
    </>
  )

  if (full) {
    return (
      <div className={styles.full} role="dialog" aria-modal="true" aria-label={label}>
        <IconButton
          className={styles.fullClose}
          label={t('common.close')}
          icon={<X aria-hidden="true" />}
          variant="surface"
          onClick={() => setFull(false)}
        />
        <div className={styles.fullBody}>{content}</div>
      </div>
    )
  }

  return (
    <figure className={styles.display} data-teacher-code={text}>
      <div className={styles.pair}>{content}</div>
      <figcaption className={styles.caption}>
        <span>{t('codes.animalHint')}</span>
        <Button
          variant="secondary"
          icon={<Maximize2 aria-hidden="true" />}
          onClick={() => setFull(true)}
        >
          {t('codes.fullscreen')}
        </Button>
      </figcaption>
    </figure>
  )
}
