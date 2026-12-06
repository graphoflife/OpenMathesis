/**
 * A topic's deck of cards (Lernkarten, docs/specs/decks.md): the cards as a
 * grid. Collected cards (recognised right once in the feed) are in colour;
 * the others are soft outlines with the picture greyed and the name still
 * readable, never marked as missing or failed. A tap turns a card over to its
 * fact; each card has a read-aloud button. Browsing is not scored.
 */
import { useState, type CSSProperties } from 'react'
import { ArrowLeft, Play } from 'lucide-react'
import { localize, type Locale, type SubjectDef } from '@openmathesis/core'
import { cardCollected } from '@openmathesis/engine'
import type { CardDef, DeckDef, TopicDef } from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { Button, cx, IconButton } from '@openmathesis/ui'
import { Picture } from '@openmathesis/widgets'
import { Page, TopBar } from '../../components/Page.tsx'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { subjectOfTopic, topicDef } from '../../learning/engine.ts'
import { deckFor } from '../../learning/packContent.ts'
import { useLearner } from '../../learning/useLearner.ts'
import { goBack, navigate } from '../../router.ts'
import styles from './Deck.module.css'

export function DeckScreen({ topic: id }: { topic: string }) {
  const topic = topicDef(id)
  const subject = subjectById(subjectOfTopic(id) ?? '')
  const deck = deckFor(id)
  if (!topic || !subject) return <Redirect route={{ name: 'home' }} />
  if (!deck) return <Redirect route={{ name: 'topic', id }} />
  return <Deck topic={topic} subject={subject} deck={deck} />
}

function Deck({ topic, subject, deck }: { topic: TopicDef; subject: SubjectDef; deck: DeckDef }) {
  const t = useT()
  const locale = useLocale()
  const { learner } = useLearner()
  const collected = new Set(
    deck.cards.filter((c) => cardCollected(learner, deck.skill, c.id)).map((c) => c.id),
  )
  const style = { '--surface-color': subject.color } as CSSProperties

  return (
    <div style={style} data-deck={deck.id}>
      <Page width="narrow">
        <TopBar
          start={
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              variant="surface"
              onClick={() => goBack({ name: 'topic', id: topic.id })}
            />
          }
        />
        <header className={styles.header}>
          <span className={styles.icon}>
            <TopicIcon icon={topic.icon} size={32} />
          </span>
          <div>
            <p className={styles.eyebrow}>{localize(topic.names, locale)}</p>
            <h1 className={styles.title}>{t('cards.title')}</h1>
            <p className={styles.count} data-cards-count>
              {t('cards.count', { done: collected.size, total: deck.cards.length })}
            </p>
          </div>
        </header>
        <p className={styles.hint}>
          {collected.size < deck.cards.length ? `${t('cards.howTo')} ` : ''}
          {t('cards.hint')}
        </p>
        <ul role="list" className={styles.grid}>
          {deck.cards.map((card) => (
            <li key={card.id}>
              <CardTile card={card} locale={locale} collected={collected.has(card.id)} />
            </li>
          ))}
        </ul>
        {collected.size < deck.cards.length ? (
          <Button
            size="lg"
            icon={<Play aria-hidden="true" fill="currentColor" />}
            onClick={() => navigate({ name: 'practiceTopic', topic: topic.id })}
            className={styles.practice}
          >
            {t('cards.practice')}
          </Button>
        ) : null}
      </Page>
    </div>
  )
}

function CardTile({
  card,
  locale,
  collected,
}: {
  card: CardDef
  locale: Locale
  collected: boolean
}) {
  const t = useT()
  const [flipped, setFlipped] = useState(false)
  const name = localize(card.names, locale)
  const fact = localize(card.fact, locale)
  const status = collected ? t('cards.collected') : t('cards.open')
  return (
    <div
      className={cx(styles.card, !collected && styles.open)}
      data-card={card.id}
      data-collected={collected}
    >
      <button
        type="button"
        className={styles.flip}
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
      >
        <span className={cx(styles.inner, flipped && styles.flipped)}>
          <span className={styles.front} aria-hidden={flipped}>
            <Picture name={card.picture} className={styles.picture} />
            <span className={styles.name}>{name}</span>
            <span className="visually-hidden">, {status}</span>
          </span>
          <span className={styles.back} aria-hidden={!flipped} data-card-fact>
            <span className={styles.fact}>{fact}</span>
          </span>
        </span>
      </button>
      <span className={styles.speak}>
        <ReadAloud text={`${name}. ${fact}`} variant="plain" />
      </span>
    </div>
  )
}
