import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { Button } from '@openmathesis/ui'
import { useT } from '../i18n/I18nProvider.tsx'
import styles from './UpdatePrompt.module.css'

/**
 * Registers the service worker. When a new version has been downloaded, it
 * asks before reloading, so a student is never interrupted mid-task.
 */
export function UpdatePrompt() {
  const t = useT()
  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW()

  useEffect(() => {
    if (!offlineReady) return
    const timer = setTimeout(() => setOfflineReady(false), 4000)
    return () => clearTimeout(timer)
  }, [offlineReady, setOfflineReady])

  if (needRefresh) {
    return (
      <div className={styles.banner} role="status">
        <span>{t('pwa.updateReady')}</span>
        <Button size="md" onClick={() => void updateServiceWorker(true)}>
          {t('pwa.update')}
        </Button>
      </div>
    )
  }
  if (offlineReady) {
    return (
      <div className={styles.banner} role="status">
        <span>{t('pwa.offlineReady')}</span>
      </div>
    )
  }
  return null
}
