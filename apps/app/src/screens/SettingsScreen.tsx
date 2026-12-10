import { useState, useSyncExternalStore, type ReactNode } from 'react'
import {
  ArrowLeft,
  Compass,
  Palette,
  PenLine,
  ShieldAlert,
  ShieldCheck,
  Shirt,
  Sticker,
  Trash2,
  Package,
  MonitorDown,
} from 'lucide-react'
import {
  SCHOOL_YEAR_CHOICES,
  LOCALES,
  LOCALE_INFO,
  localize,
  schoolYearLabel,
  type Locale,
} from '@openmathesis/core'
import { resetAreas } from '@openmathesis/engine'
import { themeName } from '@openmathesis/pack-sdk/theme'
import { SOUND_SETS } from '@openmathesis/pack-themes-default'
import { subjectById } from '@openmathesis/subjects'
import {
  Button,
  Card,
  ChoiceGroup,
  IconButton,
  PATTERNS,
  Pill,
  TextField,
  TINTS,
  type Choice,
  type ChoiceGroupProps,
} from '@openmathesis/ui'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { BackupControls } from './Backup.tsx'
import { promptInstall, useInstallState } from '../pwa/install.ts'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { PROFILE_NAME_MAX, REWARD_STYLES, type Profile, type Settings } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useQuery } from '../data/useQuery.ts'
import { selectActiveProfile, selectLocale, selectSettings } from '../data/store.ts'
import type { MessageKey } from '../i18n/catalogs.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import { getCurriculum } from '../learning/engine.ts'
import { ProfileAvatar } from '../personal/AvatarFigure.tsx'
import { activePack, SOUND_SET_THEME, soundsFor } from '../personal/catalog.ts'
import { RewardIcon } from '../personal/Reward.tsx'
import { platform } from '../platform/index.ts'
import { importedPackInfo, neededVoices } from '../content.ts'
import { goBack, navigate } from '../router.ts'
import { ALL_SUBJECTS } from './practice/PracticeScreen.tsx'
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
        <InstallSection />
        <Section title={t('settings.section.backup')}>
          <BackupControls />
        </Section>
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
        <ProfileAvatar profile={profile} size="lg" />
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
      <div className={styles.row}>
        <Button
          variant="secondary"
          icon={<Shirt aria-hidden="true" />}
          onClick={() => navigate({ name: 'avatar' })}
          data-link="avatar"
        >
          {t('avatar.edit')}
        </Button>
        <Button
          variant="secondary"
          icon={<Sticker aria-hidden="true" />}
          onClick={() => navigate({ name: 'board' })}
        >
          {t('space.title')}
        </Button>
      </div>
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
    // Every area was forgotten, so every subject's level check comes first.
    navigate({ name: 'learn', subject: ALL_SUBJECTS, mode: 'timed' })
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
      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        title={t('settings.recalibrateTitle')}
        confirm={t('settings.recalibrateStart')}
        icon={<Compass aria-hidden="true" />}
        onConfirm={() => void start()}
        marker="data-recalibrate-start"
      >
        <p>{t('settings.recalibrateBody')}</p>
      </ConfirmDialog>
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
      <VoiceHints />
    </Section>
  )
}

/**
 * How to install a voice, for each language a pack teaches whose voice is
 * missing on this device (docs/architecture/dutch.md 5). Nothing when every
 * voice is there.
 */
function VoiceHints() {
  const t = useT()
  const locale = useApp(selectLocale)
  const speech = platform.speech
  // A string, so the snapshot stays the same while nothing changes.
  const missing = useSyncExternalStore(speech.subscribe, () =>
    [
      ...new Set(
        neededVoices()
          .filter((v) => !speech.canSpeak(v.lang))
          .map((v) => v.subject),
      ),
    ].join(' '),
  )
  if (!missing) return null
  return missing.split(' ').map((id) => {
    const subject = subjectById(id)
    const language = subject ? localize(subject.names, locale) : id
    return (
      <div key={id} className={styles.voiceHint} data-voice-hint={id}>
        <p className={styles.voiceHintTitle}>{t('settings.voice.title', { language })}</p>
        <p className={styles.hint}>{t('settings.voice.body')}</p>
      </div>
    )
  })
}

/**
 * A settings choice bound to one key of the settings in effect. With `values`,
 * the label of each value is `settings.<setting>.<value>` and, for the values in
 * `hints`, its description `settings.<setting>.<value>Hint`; `options` is for
 * choices that look different (swatches, tiles).
 */
function SettingChoice<K extends keyof Settings>({
  setting,
  values,
  hints = [],
  options,
  layout,
}: {
  setting: K
  values?: readonly Settings[K][]
  hints?: readonly Settings[K][]
  options?: readonly Choice<Settings[K]>[]
  layout?: ChoiceGroupProps<Settings[K]>['layout']
}) {
  const t = useT()
  const settings = useApp(selectSettings)
  const updateSettings = useApp((s) => s.updateSettings)
  // Keys by convention; a missing one shows as the raw key on the settings page.
  const key = (suffix: string) => `settings.${setting}${suffix}` as MessageKey
  const choices =
    options ??
    (values ?? []).map((value) => ({
      value,
      label: t(key(`.${value}`)),
      ...(hints.includes(value) ? { description: t(key(`.${value}Hint`)) } : {}),
    }))
  return (
    <ChoiceGroup<Settings[K]>
      name={setting}
      label={t(key(''))}
      value={settings[setting]}
      onChange={(value) => void updateSettings({ [setting]: value })}
      choices={choices}
      {...(layout ? { layout } : {})}
    />
  )
}

function AppearanceSection() {
  const t = useT()
  const locale = useApp(selectLocale)
  const settings = useApp(selectSettings)
  const installed = useApp((s) => s.themes)
  const pack = activePack(settings, installed)
  return (
    <Section title={t('settings.section.appearance')}>
      <div className={styles.row} data-theme-current>
        <p className={styles.grow}>
          {t('themes.current', {
            name: pack ? themeName(pack.names, locale) : t('themes.standard'),
          })}
        </p>
        <Button
          variant="secondary"
          icon={<Palette aria-hidden="true" />}
          onClick={() => navigate({ name: 'themes' })}
          data-link="themes"
        >
          {t('themes.title')}
        </Button>
      </div>
      <SettingChoice setting="theme" values={['system', 'light', 'dark']} />
      <SettingChoice setting="textSize" values={['normal', 'large', 'larger']} />
      <SettingChoice setting="font" values={['auto', 'default', 'school']} hints={['auto']} />
      <SettingChoice setting="motion" values={['system', 'full', 'reduced']} />
      {pack ? null : (
        <SettingChoice
          setting="tint"
          layout="swatches"
          options={TINTS.map((tint) => ({
            value: tint,
            label: '',
            ariaLabel: t(`settings.tint.${tint}`),
            swatch: `var(--tint-${tint})`,
          }))}
        />
      )}
      <SettingChoice
        setting="pattern"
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
  const locale = useApp(selectLocale)
  const settings = useApp(selectSettings)
  const updateSettings = useApp((s) => s.updateSettings)
  const installed = useApp((s) => s.themes)
  const pack = activePack(settings, installed)
  return (
    <Section title={t('settings.section.rewards')}>
      <SettingChoice setting="rewards" values={['full', 'calm', 'off']} />
      {settings.rewards === 'full' ? (
        <SettingChoice
          setting="rewardStyle"
          layout="tiles"
          options={REWARD_STYLES.map((style) => ({
            value: style,
            label: t(`settings.rewardStyle.${style}`),
            icon: <RewardIcon style={style} />,
          }))}
        />
      ) : null}
      <SettingChoice setting="sound" values={['on', 'off']} />
      {settings.sound === 'on' ? (
        <ChoiceGroup
          name="soundSet"
          label={t('settings.soundSet')}
          value={settings.soundSet}
          onChange={(soundSet) => {
            void updateSettings({ soundSet })
            platform.sound.notes(soundsFor({ soundSet }, pack).correct)
          }}
          choices={[
            ...SOUND_SETS.map((set) => ({ value: set.id, label: localize(set.names, locale) })),
            ...(pack?.sounds
              ? [{ value: SOUND_SET_THEME, label: t('settings.soundSet.theme') }]
              : []),
          ]}
        />
      ) : null}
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
      <SettingChoice setting="choice" values={['mixed', 'off']} hints={['mixed']} />
      <SettingChoice setting="input" values={['keys', 'pen']} hints={['pen']} />
      <SettingChoice setting="inkTerms" values={['off', 'on']} hints={['on']} />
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
      <div className={styles.row} data-packs-current>
        <p className={styles.grow}>{t('settings.packs', { n: importedPackInfo().length })}</p>
        <Button
          variant="secondary"
          icon={<Package aria-hidden="true" />}
          onClick={() => navigate({ name: 'packs' })}
          data-link="packs"
        >
          {t('packs.title')}
        </Button>
      </div>
      {profiles.length > 0 ? (
        <div className={styles.profiles}>
          <h3 className={styles.subTitle}>{t('settings.profiles')}</h3>
          <ul role="list" className={styles.profileList}>
            {profiles.map((p) => (
              <li key={p.id} className={styles.profileItem}>
                <ProfileAvatar profile={p} size="sm" />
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
      <ConfirmDialog
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        title={t('settings.profile.deleteTitle', { name: toDelete?.name ?? '' })}
        confirm={t('common.delete')}
        variant="danger"
        onConfirm={() => {
          if (toDelete) void deleteProfile(toDelete.id)
          setToDelete(null)
        }}
      >
        <p>{t('settings.profile.deleteBody', { name: toDelete?.name ?? '' })}</p>
      </ConfirmDialog>
    </Section>
  )
}

function StorageStatus() {
  const t = useT()
  const loaded = useQuery('persisted', async () => ({
    persisted: await platform.storage.isPersisted(),
  }))
  // The answer to "keep my data" replaces what was loaded.
  const [asked, setAsked] = useState<{ persisted: boolean | undefined }>()
  const state = asked ?? loaded
  if (!state) return null
  const { persisted } = state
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
          onClick={() =>
            void platform.storage.requestPersistence().then((p) => setAsked({ persisted: p }))
          }
        >
          {t('settings.storage.request')}
        </Button>
      ) : null}
    </div>
  )
}

function InstallSection() {
  const t = useT()
  const state = useInstallState()
  return (
    <Section title={t('settings.section.install')}>
      <div data-install={state}>
        {state === 'installed' ? (
          <p className={`${styles.storage} ${styles.storageOk}`}>
            <ShieldCheck aria-hidden="true" />
            {t('install.installed')}
          </p>
        ) : (
          <div className={styles.storageBox}>
            <p className={styles.privacy}>{t('install.why')}</p>
            {state === 'prompt' ? (
              <Button
                variant="secondary"
                icon={<MonitorDown aria-hidden="true" />}
                onClick={() => void promptInstall()}
                data-install-button
              >
                {t('install.button')}
              </Button>
            ) : (
              <p>{t(state === 'ios' ? 'install.ios' : 'install.manual')}</p>
            )}
          </div>
        )}
      </div>
    </Section>
  )
}

function PrivacySection() {
  const t = useT()
  return (
    <Section title={t('settings.section.privacy')}>
      <p className={styles.privacy}>{t('settings.privacy.body')}</p>
      <Link route={{ name: 'privacy' }} className={styles.link} data-link="privacy">
        {t('privacy.link')}
      </Link>
      <p className={styles.version}>
        OpenMathesis · {t('settings.version', { version: __APP_VERSION__ })}
      </p>
    </Section>
  )
}
