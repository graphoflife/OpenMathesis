import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, Compass, PenLine, ShieldAlert, ShieldCheck, Trash2 } from 'lucide-react'
import {
  SCHOOL_YEAR_CHOICES,
  LOCALES,
  LOCALE_INFO,
  schoolYearLabel,
  type Locale,
} from '@openmathesis/core'
import { resetAreas } from '@openmathesis/engine'
import {
  Avatar,
  Button,
  Card,
  ChoiceGroup,
  Dialog,
  IconButton,
  PATTERNS,
  Pill,
  TextField,
  TINTS,
  type Choice,
  type ChoiceGroupProps,
} from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { AVATAR_COLORS, PROFILE_NAME_MAX, type Profile, type Settings } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { selectActiveProfile, selectLocale, selectSettings } from '../data/store.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import { getCurriculum } from '../learning/engine.ts'
import { platform } from '../platform/index.ts'
import { goBack, navigate } from '../router.ts'
import styles from './SettingsScreen.module.css'

export function SettingsScreen() {
  const t = useT()
  const activeProfile = useApp(selectActiveProfile)

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => goBack()}
          />
        }
      />
      <h1 className={styles.title}>{t('settings.title')}</h1>
      <div className={styles.sections}>
        {activeProfile ? <ProfileSection profile={activeProfile} /> : null}
        <LanguageSection />
        <AppearanceSection />
        <RewardsSection />
        <PenSection />
        <DeviceSection />
        <PrivacySection />
      </div>
    </Page>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card padding="lg" className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </Card>
  )
}

function ProfileSection({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useApp(selectLocale)
  const updateProfile = useApp((s) => s.updateProfile)
  const [name, setName] = useState(profile.name)

  return (
    <Section title={t('settings.section.profile')}>
      <div className={styles.profileRow}>
        <Avatar name={name || profile.name} color={profile.color} size="lg" />
        <TextField
          className={styles.grow}
          label={t('profile.name.label')}
          value={name}
          maxLength={PROFILE_NAME_MAX + 4}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => {
            void updateProfile(profile.id, { name })
            if (name.trim() === '') setName(profile.name)
          }}
        />
      </div>
      <ChoiceGroup
        label={t('profile.year.label')}
        layout="grid"
        value={String(profile.schoolYear)}
        onChange={(y) => void updateProfile(profile.id, { schoolYear: Number(y) })}
        choices={SCHOOL_YEAR_CHOICES.map((year) => ({
          value: String(year),
          label: schoolYearLabel(year, locale),
        }))}
      />
      <ChoiceGroup
        label={t('profile.color.label')}
        layout="swatches"
        value={profile.color}
        onChange={(color) => void updateProfile(profile.id, { color })}
        choices={AVATAR_COLORS.map((c) => ({
          value: c.hex,
          label: '',
          ariaLabel: t(`color.${c.name}`),
          swatch: c.hex,
        }))}
      />
      <FindLevelAgain profile={profile} />
    </Section>
  )
}

/** "Find my level again" (PLAN.md 8.5): forgets the levels and calibrates afresh. */
function FindLevelAgain({ profile }: { profile: Profile }) {
  const t = useT()
  const learner = useApp((s) => s.learners[profile.id])
  const saveLearner = useApp((s) => s.saveLearner)
  const [open, setOpen] = useState(false)

  const start = async () => {
    setOpen(false)
    if (learner) {
      const curriculum = getCurriculum()
      await saveLearner(profile.id, resetAreas(curriculum, learner, [...curriculum.areas.keys()]))
    }
    navigate({ name: 'learn', subject: 'math', mode: 'timed' })
  }

  return (
    <div className={styles.recalibrate}>
      <h3 className={styles.subTitle}>{t('settings.recalibrate')}</h3>
      <p className={styles.hint}>{t('settings.recalibrateHint')}</p>
      <Button
        variant="secondary"
        icon={<Compass aria-hidden="true" />}
        onClick={() => setOpen(true)}
        data-recalibrate
      >
        {t('settings.recalibrate')}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={t('settings.recalibrateTitle')}
        closeLabel={t('common.close')}
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button icon={<Compass aria-hidden="true" />} onClick={start} data-recalibrate-start>
              {t('settings.recalibrateStart')}
            </Button>
          </>
        }
      >
        <p>{t('settings.recalibrateBody')}</p>
      </Dialog>
    </div>
  )
}

function LanguageSection() {
  const t = useT()
  const locale = useApp(selectLocale)
  const setLocale = useApp((s) => s.setLocale)
  return (
    <Section title={t('settings.section.language')}>
      <ChoiceGroup<Locale>
        label={t('settings.section.language')}
        hideLabel
        layout="list"
        value={locale}
        onChange={(l) => void setLocale(l)}
        choices={LOCALES.map((l) => ({
          value: l,
          label: (
            <span className={styles.languageLabel} lang={LOCALE_INFO[l].intlTag}>
              {LOCALE_INFO[l].nativeName}
              {LOCALE_INFO[l].beta ? <Pill tone="warning">{t('common.beta')}</Pill> : null}
            </span>
          ),
        }))}
      />
    </Section>
  )
}

/** A settings choice bound to one key of the settings in effect. */
function SettingChoice<K extends keyof Settings>({
  setting,
  label,
  options,
  layout,
}: {
  setting: K
  label: string
  options: readonly Choice<Settings[K]>[]
  layout?: ChoiceGroupProps<Settings[K]>['layout']
}) {
  const settings = useApp(selectSettings)
  const updateSettings = useApp((s) => s.updateSettings)
  return (
    <ChoiceGroup<Settings[K]>
      name={setting}
      label={label}
      value={settings[setting]}
      onChange={(value) => void updateSettings({ [setting]: value })}
      choices={options}
      {...(layout ? { layout } : {})}
    />
  )
}

function AppearanceSection() {
  const t = useT()
  return (
    <Section title={t('settings.section.appearance')}>
      <SettingChoice
        setting="theme"
        label={t('settings.theme')}
        options={[
          { value: 'system', label: t('settings.theme.system') },
          { value: 'light', label: t('settings.theme.light') },
          { value: 'dark', label: t('settings.theme.dark') },
        ]}
      />
      <SettingChoice
        setting="textSize"
        label={t('settings.textSize')}
        options={[
          { value: 'normal', label: t('settings.textSize.normal') },
          { value: 'large', label: t('settings.textSize.large') },
          { value: 'larger', label: t('settings.textSize.larger') },
        ]}
      />
      <SettingChoice
        setting="font"
        label={t('settings.font')}
        options={[
          {
            value: 'auto',
            label: t('settings.font.auto'),
            description: t('settings.font.autoHint'),
          },
          { value: 'default', label: t('settings.font.default') },
          { value: 'school', label: t('settings.font.school') },
        ]}
      />
      <SettingChoice
        setting="motion"
        label={t('settings.motion')}
        options={[
          { value: 'system', label: t('settings.motion.system') },
          { value: 'full', label: t('settings.motion.full') },
          { value: 'reduced', label: t('settings.motion.reduced') },
        ]}
      />
      <SettingChoice
        setting="tint"
        label={t('settings.tint')}
        layout="swatches"
        options={TINTS.map((tint) => ({
          value: tint,
          label: '',
          ariaLabel: t(`settings.tint.${tint}`),
          swatch: `var(--tint-${tint})`,
        }))}
      />
      <SettingChoice
        setting="pattern"
        label={t('settings.pattern')}
        layout="tiles"
        options={[
          {
            value: 'none',
            label: t('settings.pattern.none'),
            icon: <span className="pattern-preview" data-pattern-preview="none" />,
          },
          ...PATTERNS.map((pattern) => ({
            value: pattern,
            label: t(`settings.pattern.${pattern}`),
            icon: <span className="pattern-preview" data-pattern-preview={pattern} />,
          })),
        ]}
      />
      <p className={styles.hint}>{t('settings.pattern.hint')}</p>
    </Section>
  )
}

function RewardsSection() {
  const t = useT()
  return (
    <Section title={t('settings.section.rewards')}>
      <SettingChoice
        setting="rewards"
        label={t('settings.rewards')}
        options={[
          { value: 'full', label: t('settings.rewards.full') },
          { value: 'calm', label: t('settings.rewards.calm') },
          { value: 'off', label: t('settings.rewards.off') },
        ]}
      />
      <SettingChoice
        setting="sound"
        label={t('settings.sound')}
        options={[
          { value: 'on', label: t('settings.sound.on') },
          { value: 'off', label: t('settings.sound.off') },
        ]}
      />
    </Section>
  )
}

/** Pen input (PLAN.md 9): keys or pen, terms by hand (beta), personal prototypes, sample collection. */
function PenSection() {
  const t = useT()
  const profile = useApp(selectActiveProfile)
  const personal = useApp((s) => (profile ? s.inkPersonal[profile.id] : undefined))
  const savePersonal = useApp((s) => s.saveInkPersonal)
  const learned = personal?.prototypes.length ?? 0
  return (
    <Section title={t('settings.section.pen')}>
      <SettingChoice
        setting="choice"
        label={t('settings.choice')}
        options={[
          {
            value: 'mixed',
            label: t('settings.choice.mixed'),
            description: t('settings.choice.mixedHint'),
          },
          { value: 'off', label: t('settings.choice.off') },
        ]}
      />
      <SettingChoice
        setting="input"
        label={t('settings.input')}
        options={[
          { value: 'keys', label: t('settings.input.keys') },
          {
            value: 'pen',
            label: t('settings.input.pen'),
            description: t('settings.input.penHint'),
          },
        ]}
      />
      <SettingChoice
        setting="inkTerms"
        label={t('settings.inkTerms')}
        options={[
          { value: 'off', label: t('settings.inkTerms.off') },
          {
            value: 'on',
            label: t('settings.inkTerms.on'),
            description: t('settings.inkTerms.onHint'),
          },
        ]}
      />
      {profile && learned > 0 ? (
        <div className={styles.row} data-ink-personal>
          <p className={styles.hint}>{t('settings.inkPersonal', { count: learned })}</p>
          <Button
            variant="secondary"
            icon={<Trash2 aria-hidden="true" />}
            onClick={() => void savePersonal(profile.id, { prototypes: [] })}
          >
            {t('settings.inkPersonal.forget')}
          </Button>
        </div>
      ) : null}
      <div className={styles.row}>
        <p className={styles.hint}>{t('settings.inkSamplesHint')}</p>
        <Button
          variant="secondary"
          icon={<PenLine aria-hidden="true" />}
          onClick={() => navigate({ name: 'inkSamples' })}
          data-ink-samples
        >
          {t('settings.inkSamples')}
        </Button>
      </div>
    </Section>
  )
}

function DeviceSection() {
  const t = useT()
  const role = useApp((s) => s.device.role)
  const setRole = useApp((s) => s.setRole)
  const profiles = useApp((s) => s.profiles)
  const deleteProfile = useApp((s) => s.deleteProfile)
  const [toDelete, setToDelete] = useState<Profile | null>(null)

  return (
    <Section title={t('settings.section.device')}>
      <ChoiceGroup
        label={t('settings.role')}
        value={role}
        onChange={(r) => void setRole(r)}
        choices={[
          { value: 'student', label: t('onboarding.role.student') },
          { value: 'teacher', label: t('onboarding.role.teacher') },
        ]}
      />
      {profiles.length > 0 ? (
        <div className={styles.profiles}>
          <h3 className={styles.subTitle}>{t('settings.profiles')}</h3>
          <ul role="list" className={styles.profileList}>
            {profiles.map((p) => (
              <li key={p.id} className={styles.profileItem}>
                <Avatar name={p.name} color={p.color} size="sm" />
                <span className={styles.grow}>{p.name}</span>
                <IconButton
                  label={`${t('settings.profile.delete')}: ${p.name}`}
                  icon={<Trash2 aria-hidden="true" />}
                  onClick={() => setToDelete(p)}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <StorageStatus />
      <Dialog
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        title={t('settings.profile.deleteTitle', { name: toDelete?.name ?? '' })}
        closeLabel={t('common.close')}
        actions={
          <>
            <Button variant="secondary" onClick={() => setToDelete(null)}>
              {t('common.cancel')}
            </Button>
            <Button
              variant="danger"
              icon={<Trash2 aria-hidden="true" />}
              onClick={() => {
                if (toDelete) void deleteProfile(toDelete.id)
                setToDelete(null)
              }}
            >
              {t('common.delete')}
            </Button>
          </>
        }
      >
        <p>{t('settings.profile.deleteBody', { name: toDelete?.name ?? '' })}</p>
      </Dialog>
    </Section>
  )
}

function StorageStatus() {
  const t = useT()
  const [persisted, setPersisted] = useState<boolean | undefined | 'loading'>('loading')

  useEffect(() => {
    let cancelled = false
    void platform.storage.isPersisted().then((value) => {
      if (!cancelled) setPersisted(value)
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (persisted === 'loading') return null
  if (persisted === true) {
    return (
      <p className={`${styles.storage} ${styles.storageOk}`}>
        <ShieldCheck aria-hidden="true" />
        {t('settings.storage.persisted')}
      </p>
    )
  }
  return (
    <div className={styles.storageBox}>
      <p className={styles.storage}>
        <ShieldAlert aria-hidden="true" />
        {persisted === false ? t('settings.storage.notPersisted') : t('settings.storage.unknown')}
      </p>
      {persisted === false ? (
        <Button
          variant="secondary"
          onClick={() => void platform.storage.requestPersistence().then(setPersisted)}
        >
          {t('settings.storage.request')}
        </Button>
      ) : null}
    </div>
  )
}

function PrivacySection() {
  const t = useT()
  return (
    <Section title={t('settings.section.privacy')}>
      <p className={styles.privacy}>{t('settings.privacy.body')}</p>
      <p className={styles.version}>
        OpenMathesis · {t('settings.version', { version: __APP_VERSION__ })}
      </p>
    </Section>
  )
}
