/**
 * "Meine Wörter" (PLAN.md phase 18 C): every word or card the student has met in a subject, per
 * topic, with when it comes back and whether it sits for the long run. The state lives on the
 * device (`LearnerState.facts`). "Wörter wiederholen" starts a session of due cards only, beside
 * the autopilot. No percentages, no ranks: a word is "im Lernen" or "sitzt".
 */
import { useMemo, type CSSProperties } from 'react'
import { ArrowLeft, Repeat } from 'lucide-react'
import { localize, type Locale } from '@openmathesis/core'
import { factEntries, MS_PER_DAY, type FactEntry } from '@openmathesis/engine'
import {
  foreignParts,
  generateInstance,
  problemOf,
  type AnyGenerator,
} from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { Button, IconButton } from '@openmathesis/ui'
import { Page, TopBar } from '../../components/Page.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { answerWords } from '../../learning/autoSpeak.ts'
import { engineContext, factSkillsOf, getCurriculum, topicDef } from '../../learning/engine.ts'
import { deckFor, GENERATORS, toolkitFor } from '../../learning/packContent.ts'
import { useLearner } from '../../learning/useLearner.ts'
import { goBack, navigate } from '../../router.ts'
import styles from './Words.module.css'

/** Instances tried to find the one that names a fact, for its label. */
const LABEL_SEARCH = 200

/**
 * What the student sees for a fact: a deck card's name, else the target-language words of an
 * instance that asks it, else the fact id made readable.
 */
function factLabel(skill: string, fact: string, locale: Locale): string {
  const curriculum = getCurriculum()
  const info = curriculum.skills.get(skill)
  if (!info) return fact
  const card = deckFor(info.topic)?.cards.find((c) => c.id === fact)
  if (card) return toolkitFor(`${skill}.cards`, locale).pick(card.names)
  const gens = info.generators
    .map((id) => GENERATORS.get(id))
    .filter((g): g is AnyGenerator => g?.fact !== undefined)
  for (const gen of gens) {
    for (let i = 0; i < LABEL_SEARCH; i++) {
      const level = i % gen.levels.length
      const instance = generateInstance(gen, level, `label-${fact}-${i}`)
      if (gen.fact?.(instance.data) !== fact) continue
      const words = answerWords(problemOf(gen, instance, toolkitFor(gen.id, locale)))
      const text = foreignParts(words)
        .map((p) => p.text)
        .join(' ')
      if (!text) break
      // An answer that is only part of the word (an article: "de" for "keuken") gets the word.
      const word = fact.split('.')[0]!.replace(/[-_]/g, ' ')
      const isWord = /^\p{L}[\p{L} ]{2,}$/u.test(word)
      return isWord && !text.toLowerCase().includes(word.split(' ')[0]!.toLowerCase())
        ? `${text} ${word}`
        : text
    }
  }
  return fact.replace(/[-_]/g, ' ').replace(/\./g, ' · ')
}

export function WordsScreen({ subject: id }: { subject: string }) {
  const subject = subjectById(id)
  if (!subject) return <Redirect route={{ name: 'home' }} />
  return <Words subject={id} color={subject.color} names={subject.names} />
}

function Words({
  subject,
  color,
  names,
}: {
  subject: string
  color: string
  names: Parameters<typeof localize>[0]
}) {
  const t = useT()
  const locale = useLocale()
  const { learner, schoolYear } = useLearner()
  const { now, day } = engineContext(schoolYear)
  const skills = useMemo(() => new Set(factSkillsOf(subject)), [subject])
  // Listed and sorted again when the learner or the day changes, not on every render (`now` is).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const entries = useMemo(() => factEntries(learner, skills, now), [learner, skills, day])
  const due = entries.filter((e) => e.due).length
  const known = entries.filter((e) => e.known).length
  const byTopic = useMemo(() => {
    const curriculum = getCurriculum()
    const groups = new Map<string, FactEntry[]>()
    for (const e of entries) {
      const topic = curriculum.skills.get(e.skill)!.topic
      const group = groups.get(topic)
      if (group) group.push(e)
      else groups.set(topic, [e])
    }
    return [...groups]
  }, [entries])
  const when = (e: FactEntry) => {
    if (e.due) return t('words.today')
    const days = Math.max(1, Math.ceil((e.next - now) / MS_PER_DAY))
    return t('words.inDays', { count: days })
  }
  const style = { '--surface-color': color } as CSSProperties

  return (
    <div style={style} data-words={subject}>
      <Page width="narrow">
        <TopBar
          start={
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              variant="surface"
              onClick={() => goBack({ name: 'subject', id: subject })}
            />
          }
        />
        <header className={styles.header}>
          <p className={styles.eyebrow}>{localize(names, locale)}</p>
          <h1 className={styles.title}>{t('words.title')}</h1>
          <p className={styles.count} data-words-count>
            {t('words.counts', { met: entries.length, due, known })}
          </p>
        </header>
        <p className={styles.hint}>{t('words.intro')}</p>
        {due > 0 ? (
          <Button
            size="lg"
            icon={<Repeat aria-hidden="true" />}
            onClick={() => navigate({ name: 'reviewWords', subject })}
            data-review-words
          >
            {t('words.review', { count: due })}
          </Button>
        ) : entries.length > 0 ? (
          <p className={styles.hint}>{t('words.nothingDue')}</p>
        ) : (
          <p className={styles.hint}>{t('words.none')}</p>
        )}
        {byTopic.map(([topic, list]) => (
          <section key={topic} className={styles.topic}>
            <h2 className={styles.topicTitle}>
              {topicDef(topic) ? localize(topicDef(topic)!.names, locale) : topic}
            </h2>
            <ul role="list" className={styles.list}>
              {list.map((e) => (
                <li
                  key={`${e.skill}|${e.fact}`}
                  className={styles.word}
                  data-word={e.fact}
                  data-due={e.due || undefined}
                >
                  <span className={styles.label}>{factLabel(e.skill, e.fact, locale)}</span>
                  <span className={styles.state}>
                    {e.known ? t('words.known') : t('words.learning')} · {when(e)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Page>
    </div>
  )
}
