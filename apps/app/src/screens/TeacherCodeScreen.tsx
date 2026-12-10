/**
 * "Code from my teacher" (PLAN.md 10.1, 8.4, 8.9, 8.10): the student scans the
 * QR code on the projector, or types the short session code, or pastes a
 * code. The app shows the check animal and what the code does, and the
 * student applies it: join the class, start the class session, take over the
 * goals, or save the playlist.
 */
import { useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft } from 'lucide-react'
import { schoolYearLabel } from '@openmathesis/core'
import type { TeacherCode } from '@openmathesis/engine'
import { Button, IconButton, TextField, useToast } from '@openmathesis/ui'
import { CheckAnimal } from '../components/CheckAnimal.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { PlaylistEntries } from '../components/PlaylistEditor.tsx'
import type { Profile } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { formatDay } from '../learning/dates.ts'
import { engineContext } from '../learning/engine.ts'
import {
  classLinkOf,
  readTeacherCode,
  withTeacherGoals,
  type Received,
} from '../learning/teacherCode.ts'
import { useLearner } from '../learning/useLearner.ts'
import { randomId } from '../platform/index.ts'
import { useCamera } from '../platform/useCamera.ts'
import { goBack, navigate } from '../router.ts'
import { topicName } from '../teacher/names.ts'
import styles from './TeacherCodeScreen.module.css'

export function TeacherCodeScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [received, setReceived] = useState<Received | undefined>()
  const [typed, setTyped] = useState('')
  const busy = useRef(false)

  const read = async (text: string) => {
    if (busy.current || received?.ok) return
    busy.current = true
    try {
      setReceived(await readTeacherCode(text, profile.classLink, profile.id))
    } finally {
      busy.current = false
    }
  }
  const camera = useCamera(videoRef, (text) => void read(text), !received)

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack()}
          />
        }
      />
      <h1 className={styles.title}>{t('join.title')}</h1>
      {received ? (
        received.ok ? (
          <Apply
            profile={profile}
            code={received.code}
            animal={received.animal}
            onAgain={() => setReceived(undefined)}
          />
        ) : (
          <div className={styles.result}>
            <p className={styles.problem} role="alert" data-join-error={received.reason}>
              <AlertTriangle aria-hidden="true" />
              <span>{t(`join.error.${received.reason}`)}</span>
            </p>
            <div>
              <Button onClick={() => setReceived(undefined)} autoFocus data-join-again>
                {t('join.again')}
              </Button>
            </div>
          </div>
        )
      ) : (
        <>
          <p className={styles.intro}>{t('join.intro')}</p>
          <div className={styles.camera}>
            <video ref={videoRef} aria-label={t('scan.camera')} data-camera={camera} />
            {camera === 'on' ? <div className={styles.frame} aria-hidden="true" /> : null}
            {camera !== 'on' ? (
              <p className={styles.cameraMessage} data-camera-message>
                {camera === 'starting' ? t('scan.starting') : t(`scan.${camera}`)}
              </p>
            ) : null}
          </div>
          <form
            className={styles.typed}
            onSubmit={(e) => {
              e.preventDefault()
              if (typed.trim()) void read(typed)
            }}
          >
            <TextField
              label={t('join.typed')}
              hint={t('join.typedHint')}
              value={typed}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              onChange={(e) => setTyped(e.target.value)}
              data-join-typed
            />
            <div>
              <Button type="submit" variant="secondary" disabled={!typed.trim()} data-join-read>
                {t('join.read')}
              </Button>
            </div>
          </form>
        </>
      )}
    </Page>
  )
}

function Apply({
  profile,
  code,
  animal,
  onAgain,
}: {
  profile: Profile
  code: TeacherCode
  animal: Extract<Received, { ok: true }>['animal']
  onAgain: () => void
}) {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const updateProfile = useApp((s) => s.updateProfile)
  const savePlaylist = useApp((s) => s.savePlaylist)
  const handle = useLearner()

  const apply = async () => {
    const at = Date.now()
    switch (code.kind) {
      case 'C':
        await updateProfile(profile.id, { classLink: classLinkOf(code, at) })
        toast.show(t('join.joined', { label: code.label }))
        navigate({ name: 'home' }, { replace: true })
        return
      case 'S':
        navigate(
          {
            name: 'lesson',
            mode: code.mode,
            amount: code.amount,
            exportAtEnd: code.exportAtEnd,
            topics: [...code.topics],
          },
          { replace: true },
        )
        return
      case 'G':
        handle.save(withTeacherGoals(handle.learner, code, engineContext(profile.schoolYear).day))
        toast.show(t('join.goalsSaved', { count: code.goals.length }))
        navigate({ name: 'home' }, { replace: true })
        return
      case 'R':
        await updateProfile(profile.id, { skipLimit: code.skipLimit })
        toast.show(t('join.rulesSaved'))
        navigate({ name: 'home' }, { replace: true })
        return
      case 'P': {
        const id = randomId()
        await savePlaylist({
          id,
          profileId: profile.id,
          name: code.name,
          entries: code.entries.map((e) => ({ ...e })),
          ...(code.seed === undefined ? {} : { seed: code.seed }),
          done: code.entries.map(() => 0),
          createdAt: at,
          updatedAt: at,
        })
        navigate({ name: 'playlist', id }, { replace: true })
        return
      }
      case 'Q': {
        // The literal, not PROTOTYPES: only then does the bundler drop the world chunk.
        if (!__PROTOTYPES__) {
          toast.show(t('join.error.quest'))
          return
        }
        const { withQuestCode } = await import('../world/join.ts')
        const world = withQuestCode(profile, code, engineContext(profile.schoolYear).day)
        if (!world) {
          toast.show(t('join.error.quest'))
          return
        }
        await updateProfile(profile.id, { world })
        navigate({ name: 'world' }, { replace: true })
        return
      }
    }
  }

  const topics = (ids: readonly string[]) =>
    ids.length ? ids.map((id) => topicName(id, locale)).join(', ') : t('join.allTopics')

  return (
    <div className={styles.result} data-join-kind={code.kind}>
      {animal ? (
        <div className={styles.check}>
          <CheckAnimal animal={animal} label={t('codes.animal')} />
          <p>{t('join.compare')}</p>
        </div>
      ) : null}
      {code.kind === 'C' ? (
        <div className={styles.summary}>
          <h2>{t('join.class', { label: code.label })}</h2>
          {code.schoolYear ? <p>{schoolYearLabel(code.schoolYear, locale)}</p> : null}
          {profile.classLink && profile.classLink.classId !== code.classId ? (
            <p className={styles.note}>
              {t('join.switchClass', { label: profile.classLink.label })}
            </p>
          ) : null}
        </div>
      ) : null}
      {code.kind === 'S' ? (
        <div className={styles.summary}>
          <h2>
            {code.mode === 'timed'
              ? t('join.session.timed', { count: code.amount })
              : code.mode === 'rounds'
                ? t('join.session.rounds', { count: code.amount })
                : t('join.session.endless')}
          </h2>
          <p>{topics(code.topics)}</p>
          {code.exportAtEnd ? <p className={styles.note}>{t('join.session.export')}</p> : null}
        </div>
      ) : null}
      {code.kind === 'G' ? (
        <div className={styles.summary}>
          <h2>{t('join.goals')}</h2>
          <ul role="list" className={styles.goals}>
            {code.goals.map((g, i) => (
              <li key={i}>
                <strong>{formatDay(g.due, locale)}</strong> · {topics(g.topics)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {code.kind === 'R' ? (
        <div className={styles.summary}>
          <h2>{t('join.rules')}</h2>
          <p>{t('join.rulesHint')}</p>
        </div>
      ) : null}
      {code.kind === 'Q' ? (
        <div className={styles.summary}>
          <h2>{t('join.quest')}</h2>
          <p>{code.policy === 'same' ? t('join.quest.same') : t('join.quest.own')}</p>
        </div>
      ) : null}
      {code.kind === 'P' ? (
        <PlaylistEntries title={code.name || t('board.untitled')} entries={code.entries} />
      ) : null}
      <div className={styles.actions}>
        <Button onClick={() => void apply()} autoFocus data-join-apply>
          {t(`join.apply.${code.kind}`)}
        </Button>
        <Button variant="secondary" onClick={onAgain}>
          {t('join.again')}
        </Button>
      </div>
    </div>
  )
}
