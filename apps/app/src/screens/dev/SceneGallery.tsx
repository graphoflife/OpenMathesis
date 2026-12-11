import { Card } from '@openmathesis/ui'
import { SCENE_EXAMPLES, SceneView } from '@openmathesis/widgets'
import { describeScene } from '@openmathesis/pack-sdk'
import { BackButton, Page, TopBar } from '../../components/Page.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import styles from './SceneGallery.module.css'

/** #/dev/scenes: every catalog scene in the current language and theme, for design review. */
export function SceneGallery() {
  const t = useT()
  const locale = useLocale()
  return (
    <Page>
      <TopBar start={<BackButton variant="plain" />} />
      <h1 className={styles.title}>{t('dev.scenes.title')}</h1>
      <p className={styles.subtitle}>{t('dev.scenes.subtitle')}</p>
      <div className={styles.grid}>
        {SCENE_EXAMPLES.map((scene, i) => (
          <Card key={i} padding="lg" className={styles.card}>
            <SceneView scene={scene} locale={locale} />
            <p className={styles.caption}>{describeScene(scene, locale)}</p>
          </Card>
        ))}
      </div>
    </Page>
  )
}
