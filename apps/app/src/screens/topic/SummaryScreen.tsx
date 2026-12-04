/**
 * A topic's summary (PLAN.md section 12, "theory to look at"): the key ideas,
 * rules, words and one or two worked examples, to read at one's own pace and
 * to print as a sheet for the folder. The print layout hides the controls.
 */
import { useMemo, type CSSProperties } from 'react'
import { ArrowLeft, Printer } from 'lucide-react'
import { localize, type Locale, type SubjectDef } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import {
  packToolkit,
  type SummaryBlock,
  type SummaryDef,
  type TopicDef,
} from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { Button, IconButton } from '@openmathesis/ui'
import { MathBlock, RichText, SceneView } from '@openmathesis/widgets'
import { Page, TopBar } from '../../components/Page.tsx'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { subjectOfTopic, summaryFor, topicDef } from '../../learning/engine.ts'
import { goBack } from '../../router.ts'
import { WorkedExample } from '../practice/LessonView.tsx'
import { ReadingExplain } from '../practice/Steps.tsx'
import { useYearsLabel } from '../overview/TopicCard.tsx'
import styles from './Summary.module.css'

export function SummaryScreen({ topic: id }: { topic: string }) {
  const topic = topicDef(id)
  const subject = subjectById(subjectOfTopic(id) ?? '')
  const summary = summaryFor(id)
  if (!topic || !subject) return <Redirect route={{ name: 'home' }} />
  if (!summary) return <Redirect route={{ name: 'topic', id }} />
  return <SummarySheet topic={topic} subject={subject} summary={summary} />
}

function SummarySheet({
  topic,
  subject,
  summary,
}: {
  topic: TopicDef
  subject: SubjectDef
  summary: SummaryDef
}) {
  const t = useT()
  const locale = useLocale()
  const years = useYearsLabel()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const blocks = useMemo(() => summary.blocks(toolkit), [summary, toolkit])
  const style = { '--surface-color': subject.color } as CSSProperties

  return (
    <div style={style} data-summary={topic.id}>
      <Page width="narrow">
        <div className={styles.controls}>
          <TopBar
            start={
              <IconButton
                label={t('common.back')}
                icon={<ArrowLeft aria-hidden="true" />}
                variant="surface"
                onClick={() => goBack({ name: 'topic', id: topic.id })}
              />
            }
            end={
              <Button
                variant="secondary"
                icon={<Printer aria-hidden="true" />}
                onClick={() => window.print()}
                data-print
              >
                {t('summary.print')}
              </Button>
            }
          />
        </div>
        <article className={styles.sheet}>
          <header className={styles.header}>
            <span className={styles.icon}>
              <TopicIcon icon={topic.icon} size={32} />
            </span>
            <div>
              <p className={styles.eyebrow}>
                {t('summary.eyebrow')} · {years(topic.years)}
              </p>
              <h1 className={styles.title}>{localize(topic.names, locale)}</h1>
            </div>
          </header>
          <ReadingExplain>
            {blocks.map((block, i) => (
              <Block key={i} block={block} locale={locale} />
            ))}
          </ReadingExplain>
        </article>
      </Page>
    </div>
  )
}

function Block({ block, locale }: { block: SummaryBlock; locale: Locale }) {
  const t = useT()
  switch (block.kind) {
    case 'heading':
      return (
        <h2 className={styles.heading}>
          <RichText text={block.said.text} />
        </h2>
      )
    case 'text':
      return (
        <div className={styles.text}>
          <RichText text={block.said.text} as="p" />
          <span className={styles.noPrint}>
            <ReadAloud text={block.said.spoken} />
          </span>
        </div>
      )
    case 'rule':
      return (
        <div className={styles.rule}>
          <RichText text={block.said.text} as="p" />
          {block.math ? <MathBlock latex={block.math} className={styles.ruleMath} /> : null}
        </div>
      )
    case 'picture':
      return (
        <figure className={styles.picture}>
          <SceneView scene={block.scene} locale={locale} />
          {block.said ? (
            <figcaption>
              <RichText text={block.said.text} />
            </figcaption>
          ) : null}
        </figure>
      )
    case 'example':
      return (
        <div className={styles.example}>
          <WorkedExample example={block} locale={locale} />
        </div>
      )
    case 'words':
      return (
        <dl className={styles.words} aria-label={t('summary.words')}>
          {block.items.map((item, i) => (
            <div key={i} className={styles.word}>
              <dt>
                <RichText text={item.word.text} />
              </dt>
              <dd>
                <RichText text={item.meaning.text} />
              </dd>
            </div>
          ))}
        </dl>
      )
  }
}
