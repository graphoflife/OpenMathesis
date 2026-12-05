/**
 * "How I learn" (PLAN.md 8.7): what the app has noticed about how the student
 * practises, in plain words, and the two things the student decides: how
 * tricky the problems should be (the challenge setting behind p*) and whether
 * the app may adjust it a little on its own.
 */
import { engineContext } from '../learning/engine.ts'
import { ArrowLeft, Lock } from 'lucide-react'
import { setChallenge, setDriftOff, targetP, type Challenge } from '@openmathesis/engine'
import { ChoiceGroup, IconButton } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { useLearner } from '../learning/useLearner.ts'
import { goBack } from '../router.ts'
import styles from './HowILearnScreen.module.css'

type Adjust = 'on' | 'off'

/** Rates in words, never as numbers: below 10 % rarely, below 30 % sometimes, otherwise often. */
function rateWord(rate: number): MessageKey {
  if (rate < 0.1) return 'howILearn.rare'
  if (rate < 0.3) return 'howILearn.sometimes'
  return 'howILearn.often'
}

export function HowILearnScreen() {
  const t = useT()
  const { learner, schoolYear, save } = useLearner()
  const { traits } = learner
  const outOfTen = Math.round(targetP(traits, engineContext(schoolYear).schoolYear) * 10)

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'subject', id: 'math' })}
          />
        }
      />
      <h1 className={styles.title}>{t('howILearn.title')}</h1>
      <p className={styles.intro}>{t('howILearn.intro')}</p>

      <section className={styles.section} data-challenge>
        <ChoiceGroup<Challenge>
          label={t('howILearn.challenge')}
          layout="list"
          value={traits.challenge}
          onChange={(challenge) => save(setChallenge(learner, challenge))}
          choices={[
            {
              value: 'gentle',
              label: t('howILearn.gentle'),
              description: t('howILearn.gentleHint'),
            },
            {
              value: 'balanced',
              label: t('howILearn.balanced'),
              description: t('howILearn.balancedHint'),
            },
            { value: 'bold', label: t('howILearn.bold'), description: t('howILearn.boldHint') },
          ]}
        />
        <p className={styles.target} data-target>
          {t('howILearn.target', { count: outOfTen })}
        </p>
      </section>

      <section className={styles.section} data-adjust>
        <ChoiceGroup<Adjust>
          label={t('howILearn.adjust')}
          value={traits.driftOff ? 'off' : 'on'}
          onChange={(value) => save(setDriftOff(learner, value === 'off'))}
          choices={[
            { value: 'on', label: t('howILearn.adjustOn') },
            { value: 'off', label: t('howILearn.adjustOff') },
          ]}
        />
        <p className={styles.hint}>{t('howILearn.adjustHint')}</p>
      </section>

      <section aria-labelledby="noticed-title" className={styles.section}>
        <h2 id="noticed-title" className={styles.sectionTitle}>
          {t('howILearn.noticed')}
        </h2>
        {traits.items === 0 ? (
          <p className={styles.hint}>{t('howILearn.nothingYet')}</p>
        ) : (
          <dl className={styles.facts} data-noticed>
            <dt>{t('howILearn.sessions')}</dt>
            <dd>{traits.sessions}</dd>
            <dt>{t('howILearn.items')}</dt>
            <dd>{traits.items}</dd>
            {traits.sessions > 0 ? (
              <>
                <dt>{t('howILearn.minutes')}</dt>
                <dd>
                  {t('howILearn.minutesValue', { count: Math.max(1, Math.round(traits.minutes)) })}
                </dd>
              </>
            ) : null}
            <dt>{t('howILearn.hints')}</dt>
            <dd>{t(rateWord(traits.hint))}</dd>
            <dt>{t('howILearn.solutions')}</dt>
            <dd>{t(rateWord(traits.solution))}</dd>
          </dl>
        )}
      </section>

      <p className={styles.private}>
        <Lock size={18} aria-hidden="true" />
        {t('howILearn.private')}
      </p>
    </Page>
  )
}
