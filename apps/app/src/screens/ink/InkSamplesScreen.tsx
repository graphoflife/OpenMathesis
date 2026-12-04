/**
 * Collecting handwriting samples (PLAN.md 9, gate G2). A writer copies
 * symbols, numbers and terms into a writing box; each sample keeps only the
 * strokes, what was to be written, and optionally an age group and the
 * writing hand. Samples stay on the device until they are exported as a JSON
 * file for training and measuring the recognizer (`pnpm ink train|eval`).
 */
import { ArrowLeft, Download, RotateCcw, SkipForward, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createRng, NOTATION, type Locale } from '@openmathesis/core'
import {
  collectionRound,
  compactPoint,
  SAMPLE_FORMAT,
  type AgeGroup,
  type Hand,
  type Ink,
  type PointerKind,
  type Prompt,
  type SampleFile,
} from '@openmathesis/ink'
import { Button, Card, ChoiceGroup, Dialog, IconButton } from '@openmathesis/ui'
import { guidesFor, InkCanvas, RichText } from '@openmathesis/widgets'
import { Page, TopBar } from '../../components/Page.tsx'
import type { InkSampleRecord } from '../../data/model.ts'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectLocale } from '../../data/store.ts'
import { useT } from '../../i18n/I18nProvider.tsx'
import type { MessageKey } from '../../i18n/catalogs.ts'
import { platform } from '../../platform/index.ts'
import { goBack } from '../../router.ts'
import styles from './InkSamplesScreen.module.css'

type Years = AgeGroup | 'none'
type HandChoice = Hand | 'none'

interface Writing {
  prompts: Prompt[]
  index: number
  ink: Ink
  size: { width: number; height: number }
  pointer: PointerKind
  saved: number
}

export function InkSamplesScreen() {
  const t = useT()
  const locale = useApp(selectLocale)
  const list = useApp((s) => s.inkSamples)
  const add = useApp((s) => s.addInkSample)
  const clear = useApp((s) => s.clearInkSamples)
  const [stored, setStored] = useState<InkSampleRecord[] | null>(null)
  const [years, setYears] = useState<Years>('none')
  const [hand, setHand] = useState<HandChoice>('none')
  const [writing, setWriting] = useState<Writing | null>(null)
  const [done, setDone] = useState<number | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    let alive = true
    void list().then((records) => {
      if (alive) setStored(records)
    })
    return () => {
      alive = false
    }
  }, [list, writing, done])

  const writer = {
    ...(years === 'none' ? {} : { years }),
    ...(hand === 'none' ? {} : { hand }),
  }

  const start = () => {
    const prompts = collectionRound(createRng(`samples-${Date.now()}`), NOTATION[locale].decimal)
    setDone(null)
    setWriting({
      prompts,
      index: 0,
      ink: [],
      size: { width: 0, height: 0 },
      pointer: 'touch',
      saved: 0,
    })
  }

  const advance = async (save: boolean) => {
    if (!writing) return
    const prompt = writing.prompts[writing.index]!
    let saved = writing.saved
    if (save && writing.ink.length > 0) {
      await add({
        sample: {
          prompt,
          ink: writing.ink.map((stroke) => stroke.map(compactPoint)),
          guides: guidesFor(writing.size.height),
          box: writing.size,
        },
        writer,
        pointer: writing.pointer,
        createdAt: Date.now(),
      })
      saved++
    }
    const index = writing.index + 1
    if (index >= writing.prompts.length) {
      setWriting(null)
      setDone(saved)
    } else setWriting({ ...writing, index, ink: [], saved })
  }

  const exportFile = async () => {
    const records = await list()
    if (records.length === 0) return
    const pointers = records.map((r) => r.pointer)
    const most = (['pen', 'touch', 'mouse'] as const).reduce((a, b) =>
      pointers.filter((p) => p === b).length > pointers.filter((p) => p === a).length ? b : a,
    )
    const day = new Date().toISOString().slice(0, 10)
    const file: SampleFile = {
      format: SAMPLE_FORMAT,
      version: 1,
      created: day,
      writer: records[0]!.writer,
      device: { pointer: most },
      samples: records.map((r) => r.sample),
    }
    await platform.files.save(
      `openmathesis-ink-samples-${day}.json`,
      'application/json',
      JSON.stringify(file),
    )
  }

  const count = stored?.length ?? 0
  const prompt = writing ? writing.prompts[writing.index] : undefined

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => (writing ? setWriting(null) : goBack({ name: 'settings' }))}
          />
        }
      />
      <h1 className={styles.title}>{t('samples.title')}</h1>

      {writing && prompt ? (
        <section className={styles.writing} data-sample-prompt={writing.index}>
          <p className={styles.progress}>
            {t('samples.progress', { done: writing.index + 1, total: writing.prompts.length })}
          </p>
          <Card padding="lg" className={styles.prompt}>
            <span className={styles.write}>{t('samples.write')}</span>
            <PromptView prompt={prompt} locale={locale} />
          </Card>
          <InkCanvas
            key={writing.index}
            ink={writing.ink}
            onChange={(ink, size, pointer) => setWriting({ ...writing, ink, size, pointer })}
            label={t('samples.box')}
            guides
            className={prompt.kind === 'symbol' ? styles.boxSymbol : styles.boxWide}
            name="sample"
          />
          <div className={styles.actions}>
            <Button
              variant="ghost"
              icon={<RotateCcw aria-hidden="true" />}
              disabled={writing.ink.length === 0}
              onClick={() => setWriting({ ...writing, ink: [] })}
            >
              {t('samples.again')}
            </Button>
            <Button
              variant="secondary"
              icon={<SkipForward aria-hidden="true" />}
              onClick={() => void advance(false)}
            >
              {t('samples.skip')}
            </Button>
            <Button
              disabled={writing.ink.length === 0}
              onClick={() => void advance(true)}
              data-sample-next
            >
              {t('samples.next')}
            </Button>
          </div>
          <Button variant="ghost" onClick={() => setWriting(null)}>
            {t('samples.finish')}
          </Button>
        </section>
      ) : (
        <div className={styles.sections}>
          {done !== null ? (
            <p className={styles.thanks} role="status" data-samples-done>
              {t('samples.thanks', { count: done })}
            </p>
          ) : null}
          <Card padding="lg" className={styles.section}>
            <p>{t('samples.intro')}</p>
            <p className={styles.hint}>{t('samples.privacy')}</p>
            <p className={styles.hint}>{t('samples.consent')}</p>
            <ChoiceGroup<Years>
              label={t('samples.years')}
              value={years}
              onChange={setYears}
              choices={(['none', '1-2', '3-4', '5-6', '7-9', '10+', 'adult'] as const).map(
                (value) => ({
                  value,
                  label: t(`samples.years.${value}` as MessageKey),
                }),
              )}
            />
            <ChoiceGroup<HandChoice>
              label={t('samples.hand')}
              value={hand}
              onChange={setHand}
              choices={(['none', 'left', 'right'] as const).map((value) => ({
                value,
                label: t(`samples.hand.${value}` as MessageKey),
              }))}
            />
            <Button onClick={start} data-samples-start>
              {done === null ? t('samples.start') : t('samples.another')}
            </Button>
          </Card>
          <Card padding="lg" className={styles.section}>
            <p data-samples-count={count}>{t('samples.stored', { count })}</p>
            <div className={styles.actions}>
              <Button
                variant="secondary"
                icon={<Download aria-hidden="true" />}
                disabled={count === 0}
                onClick={() => void exportFile()}
                data-samples-export
              >
                {t('samples.export')}
              </Button>
              <Button
                variant="ghost"
                icon={<Trash2 aria-hidden="true" />}
                disabled={count === 0}
                onClick={() => setConfirmDelete(true)}
              >
                {t('samples.delete')}
              </Button>
            </div>
            <p className={styles.hint}>{t('samples.oneWriter')}</p>
          </Card>
        </div>
      )}

      <Dialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={t('samples.deleteTitle')}
        closeLabel={t('common.close')}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
              {t('common.cancel')}
            </Button>
            <Button
              icon={<Trash2 aria-hidden="true" />}
              onClick={() => {
                setConfirmDelete(false)
                void clear().then(() => setStored([]))
              }}
            >
              {t('samples.delete')}
            </Button>
          </>
        }
      >
        <p>{t('samples.deleteBody', { count })}</p>
      </Dialog>
    </Page>
  )
}

const SYMBOL_TEXT: Record<string, string> = { '-': '−', dot: '.', comma: ',', root: '√' }

function PromptView({ prompt, locale }: { prompt: Prompt; locale: Locale }) {
  const t = useT()
  if (prompt.kind === 'expression') {
    return <RichText text={`$${prompt.latex}$`} className={styles.target} />
  }
  if (prompt.kind === 'number') return <span className={styles.target}>{prompt.text}</span>
  const shown = SYMBOL_TEXT[prompt.shape] ?? prompt.shape
  const name = shapeName(prompt.shape, t)
  return (
    <span className={styles.symbolTarget} lang={locale}>
      <span className={styles.target} aria-hidden={name ? 'true' : undefined}>
        {shown}
      </span>
      {name ? <span className={styles.name}>{name}</span> : null}
    </span>
  )
}

function shapeName(shape: string, t: ReturnType<typeof useT>): string | undefined {
  const keys: Record<string, MessageKey> = {
    '+': 'samples.shape.plus',
    '-': 'samples.shape.minus',
    '=': 'samples.shape.equals',
    ':': 'samples.shape.colon',
    dot: 'samples.shape.dot',
    comma: 'samples.shape.comma',
    '(': 'samples.shape.open',
    ')': 'samples.shape.close',
    '%': 'samples.shape.percent',
    root: 'samples.shape.root',
  }
  const key = keys[shape]
  return key ? t(key) : undefined
}
