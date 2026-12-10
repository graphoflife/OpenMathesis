/**
 * The theory before practising (PLAN.md 7.6, section 12): the lessons of the
 * skills, one page per screen. A cover page names what comes; then every
 * lesson card is a page that fills a phone and sits as a calm, centred column
 * on a laptop. Swipe, the arrow keys or the buttons turn the pages; "Weiter"
 * stays on the same spot on every page and becomes "Jetzt üben" on the last.
 * The theory can always be skipped.
 */
import {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Play, X } from 'lucide-react'
import { localize } from '@openmathesis/core'
import { type LessonDef } from '@openmathesis/pack-sdk'
import { Button, IconButton } from '@openmathesis/ui'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { skillDef, topicDef } from '../../learning/engine.ts'
import { contentToolkit } from '../../learning/packContent.ts'
import { LessonCardView } from './LessonView.tsx'
import { ExplainContext, ReadingExplain } from './Steps.tsx'
import styles from './TheoryDeck.module.css'

type Page =
  | { kind: 'cover' }
  | { kind: 'card'; lesson: LessonDef; card: ReturnType<LessonDef['cards']>[number] }

/** Horizontal distance (px) a swipe needs to turn the page. */
const SWIPE = 60

export function TheoryDeck({
  lessons,
  title,
  onDone,
  doneLabel,
  overlay = false,
  marker,
  onSkip,
  skipLabel,
}: {
  lessons: readonly LessonDef[]
  /** What is practised afterwards (a topic or skill name). */
  title: string
  onDone: () => void
  /** Label of the last button (default: "Jetzt üben"). */
  doneLabel?: string
  /** Above the screen it opens from (practice stays as it is underneath). */
  overlay?: boolean
  /** "Überspringen" instead of reading to the end (default: `onDone`). */
  onSkip?: () => void
  /** Label of the skip button (default: "Überspringen"). */
  skipLabel?: string
  /** `data-theory` for tests: `first` before a round, `lesson` as overlay, `new` before a new skill. */
  marker?: 'first' | 'lesson' | 'new'
}) {
  const t = useT()
  const locale = useLocale()
  // Worked examples need the explain context: the session's, or the reading one before a round.
  const inSession = useContext(ExplainContext) !== null
  const explain = (node: ReactNode) => (inSession ? node : <ReadingExplain>{node}</ReadingExplain>)
  const toolkit = useMemo(() => contentToolkit(locale), [locale])
  const pages = useMemo<Page[]>(
    () => [
      { kind: 'cover' },
      ...lessons.flatMap((lesson) =>
        lesson.cards(toolkit).map((card) => ({ kind: 'card' as const, lesson, card })),
      ),
    ],
    [lessons, toolkit],
  )
  const [index, setIndex] = useState(0)
  const page = pages[index]!
  const last = index === pages.length - 1
  const start = useRef<number | undefined>(undefined)
  const body = useRef<HTMLDivElement>(null)

  const go = (to: number) => {
    if (to < 0) return
    if (to >= pages.length) return onDone()
    setIndex(to)
  }
  const goRef = useRef(go)
  useEffect(() => {
    goRef.current = go
  })

  useEffect(() => {
    body.current?.scrollTo?.({ top: 0 })
  }, [index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowRight') goRef.current(index + 1)
      if (e.key === 'ArrowLeft') goRef.current(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  const onPointerDown = (e: PointerEvent) => {
    start.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (start.current === undefined) return
    const dx = e.clientX - start.current
    start.current = undefined
    if (dx < -SWIPE) go(index + 1)
    else if (dx > SWIPE) go(index - 1)
  }

  const firstSkill = lessons[0]?.skill
  const topic = firstSkill ? topicDef(skillDef(firstSkill)?.topic ?? '') : undefined

  return (
    <section
      className={overlay ? `${styles.deck} ${styles.overlay}` : styles.deck}
      aria-label={t('theory.title')}
      data-theory={marker ?? (overlay ? 'lesson' : 'first')}
    >
      <header className={styles.head}>
        <span className={styles.headTitle}>
          <BookOpen aria-hidden="true" />
          {t('theory.title')}
        </span>
        <span className={styles.dots} aria-hidden="true">
          {pages.map((_, i) => (
            <span key={i} className={i === index ? styles.dotOn : styles.dot} />
          ))}
        </span>
        <Button
          variant="ghost"
          icon={<X aria-hidden="true" />}
          onClick={onSkip ?? onDone}
          data-theory-skip
        >
          {skipLabel ?? t('theory.skip')}
        </Button>
      </header>

      <div
        ref={body}
        className={styles.body}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-theory-page={index}
      >
        <article className={styles.page} key={index} aria-live="polite">
          {page.kind === 'cover' ? (
            <div className={styles.cover}>
              {topic ? (
                <span className={styles.coverIcon}>
                  <TopicIcon icon={topic.icon} size={56} />
                </span>
              ) : null}
              <p className={styles.eyebrow}>{t('theory.before')}</p>
              <h1 className={styles.coverTitle}>{title}</h1>
              <ul role="list" className={styles.contents}>
                {lessons.map((lesson) => (
                  <li key={lesson.id}>{localize(lesson.names, locale)}</li>
                ))}
              </ul>
              <p className={styles.hint}>{t('theory.pages', { count: pages.length - 1 })}</p>
            </div>
          ) : (
            <>
              <p className={styles.eyebrow}>{localize(page.lesson.names, locale)}</p>
              <div className={styles.card}>
                {explain(<LessonCardView card={page.card} locale={locale} />)}
              </div>
            </>
          )}
        </article>
      </div>

      <footer className={styles.foot}>
        <span className={styles.footSide}>
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            disabled={index === 0}
            onClick={() => go(index - 1)}
            data-theory-back
          />
          <span className={styles.count}>
            {t('theory.page', { page: index + 1, total: pages.length })}
          </span>
        </span>
        <span className={styles.footMain}>
          <Button
            key={last ? 'done' : 'next'}
            size="lg"
            icon={
              last ? (
                <Play aria-hidden="true" fill="currentColor" />
              ) : (
                <ArrowRight aria-hidden="true" />
              )
            }
            onClick={() => go(index + 1)}
            autoFocus
            className={styles.next}
            data-theory-next
          >
            {last ? (doneLabel ?? t('theory.practise')) : t('practice.next')}
          </Button>
        </span>
      </footer>
    </section>
  )
}
