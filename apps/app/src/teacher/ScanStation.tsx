/**
 * The scan station (PLAN.md 10.1): the camera stays on, students hold their
 * export code under it on their way out. Every code is confirmed with a tone
 * and the student's name; a code read twice is ignored. Without a camera,
 * codes can be pasted (one per line) or opened from files.
 */
import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, Check, ScanLine } from 'lucide-react'
import { Button, IconButton, cx } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { CameraFailure, type CameraError } from '../platform/camera.ts'
import { platform } from '../platform/index.ts'
import { goBack, navigate } from '../router.ts'
import { codesIn, readExportCode } from './readCode.ts'
import styles from './Teacher.module.css'
import { useClass } from './useClass.ts'

type CameraState = 'starting' | 'on' | CameraError

interface Shown {
  readonly tone: 'ok' | 'warn'
  readonly text: string
}

export function ScanStation({ classId }: { classId: string }) {
  const t = useT()
  const handle = useClass(classId)
  const addScan = useApp((s) => s.addScan)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [camera, setCamera] = useState<CameraState>('starting')
  const [last, setLast] = useState<Shown | undefined>()
  const [read, setRead] = useState<string[]>([])
  const [sound, setSound] = useState(true)
  const [pasted, setPasted] = useState('')
  const seen = useRef(new Set<string>())
  const queue = useRef(Promise.resolve())
  const soundRef = useRef(sound)
  useEffect(() => {
    soundRef.current = sound
  }, [sound])

  const handleCode = (text: string) => {
    queue.current = queue.current.then(async () => {
      const result = readExportCode(text)
      if (!result.ok) {
        if (soundRef.current) platform.sound.play('again')
        setLast({
          tone: 'warn',
          text: t(
            result.reason === 'notExport'
              ? 'scan.notExport'
              : result.reason === 'version'
                ? 'student.otherVersion'
                : 'scan.misread',
          ),
        })
        return
      }
      // The same code held up twice in a row: nothing new.
      if (seen.current.has(result.code)) return
      seen.current.add(result.code)
      const status = await addScan(classId, result.code, result.data)
      const name = result.data.name
      if (soundRef.current) platform.sound.play('ok')
      setLast({
        tone: result.readable ? 'ok' : 'warn',
        text: !result.readable
          ? t('scan.otherVersion', { name })
          : t(status === 'new' ? 'scan.new' : status === 'same' ? 'scan.same' : 'scan.updated', {
              name,
            }),
      })
      if (status !== 'same') setRead((list) => [name, ...list.filter((n) => n !== name)])
    })
  }
  const handleRef = useRef(handleCode)
  useEffect(() => {
    handleRef.current = handleCode
  })

  useEffect(() => {
    let stop: (() => void) | undefined
    let cancelled = false
    const video = videoRef.current
    if (!video) return
    void platform
      .camera()
      .then((port) => port.scan(video, (text) => handleRef.current(text)))
      .then((stopCamera) => {
        if (cancelled) stopCamera()
        else {
          stop = stopCamera
          setCamera('on')
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setCamera(error instanceof CameraFailure ? error.reason : 'unsupported')
        }
      })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  function readPasted() {
    for (const code of codesIn(pasted.trim())) handleCode(code)
    if (!codesIn(pasted.trim()).length) handleCode(pasted.trim())
    setPasted('')
  }

  const name = handle.record?.name ?? ''

  return (
    <Page>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'class', id: classId })}
          />
        }
        end={
          <Button
            onClick={() => navigate({ name: 'class', id: classId }, { replace: true })}
            data-done
          >
            {t('scan.done')}
          </Button>
        }
      />
      <h1 className={styles.title}>
        {t('scan.title')}
        {name ? ` · ${name}` : ''}
      </h1>
      <p className={styles.intro}>{t('scan.hint')}</p>

      <div className={styles.station}>
        <div className={styles.camera}>
          <video ref={videoRef} aria-label={t('scan.camera')} data-camera={camera} />
          {camera === 'on' ? <div className={styles.frame} aria-hidden="true" /> : null}
          {camera !== 'on' ? (
            <p className={styles.cameraMessage} data-camera-message>
              {camera === 'starting' ? t('scan.starting') : t(`scan.${camera}`)}
            </p>
          ) : null}
        </div>

        <div className={styles.section}>
          <div
            className={cx(styles.last, last ? styles[last.tone] : styles.idle)}
            role="status"
            aria-live="polite"
            data-last={last?.tone ?? 'idle'}
          >
            {last?.tone === 'ok' ? <Check aria-hidden="true" /> : null}
            {last?.tone === 'warn' ? <AlertTriangle aria-hidden="true" /> : null}
            {!last ? <ScanLine aria-hidden="true" /> : null}
            <span>{last?.text ?? t('scan.hint')}</span>
          </div>
          <p className={styles.count} data-count={read.length}>
            {t('scan.count', { count: read.length })}
          </p>
          {read.length ? (
            <ul role="list" className={styles.names} aria-label={t('scan.recent')}>
              {read.map((n) => (
                <li key={n} className={styles.name}>
                  {n}
                </li>
              ))}
            </ul>
          ) : null}
          <label className={styles.toggle}>
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />
            {t('scan.sound')}
          </label>

          <div className={styles.paste}>
            <label htmlFor="paste-code" className={styles.subTitle}>
              {t('scan.paste')}
            </label>
            <p className={styles.hint}>{t('scan.pasteHint')}</p>
            <textarea
              id="paste-code"
              value={pasted}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              onChange={(e) => setPasted(e.target.value)}
              data-paste
            />
            <div>
              <Button variant="secondary" onClick={readPasted} disabled={!pasted.trim()} data-read>
                {t('scan.read')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}
