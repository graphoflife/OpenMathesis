import { lazy, Suspense } from 'react'

/** The topic page (with the lessons and KaTeX), its summary and cards, the skill map and the uses load in their own chunks. */
const TopicScreen = lazy(() =>
  import('../topic/TopicScreen.tsx').then((m) => ({ default: m.TopicScreen })),
)
const SkillMapScreen = lazy(() =>
  import('../map/SkillMapScreen.tsx').then((m) => ({ default: m.SkillMapScreen })),
)
const SummaryScreen = lazy(() =>
  import('../topic/SummaryScreen.tsx').then((m) => ({ default: m.SummaryScreen })),
)
const DeckScreen = lazy(() =>
  import('../topic/DeckScreen.tsx').then((m) => ({ default: m.DeckScreen })),
)
const WordsScreen = lazy(() =>
  import('../topic/WordsScreen.tsx').then((m) => ({ default: m.WordsScreen })),
)
const UsesScreen = lazy(() =>
  import('../uses/UsesScreen.tsx').then((m) => ({ default: m.UsesScreen })),
)

export function TopicRoute({ id }: { id: string }) {
  return (
    <Suspense fallback={null}>
      <TopicScreen id={id} />
    </Suspense>
  )
}

export function MapRoute({ subject }: { subject: string }) {
  return (
    <Suspense fallback={null}>
      <SkillMapScreen subject={subject} />
    </Suspense>
  )
}

export function SummaryRoute({ topic }: { topic: string }) {
  return (
    <Suspense fallback={null}>
      <SummaryScreen topic={topic} />
    </Suspense>
  )
}

export function UsesRoute({ subject, field }: { subject: string; field?: string | undefined }) {
  return (
    <Suspense fallback={null}>
      <UsesScreen subject={subject} field={field} />
    </Suspense>
  )
}

export function DeckRoute({ topic }: { topic: string }) {
  return (
    <Suspense fallback={null}>
      <DeckScreen topic={topic} />
    </Suspense>
  )
}

export function WordsRoute({ subject }: { subject: string }) {
  return (
    <Suspense fallback={null}>
      <WordsScreen subject={subject} />
    </Suspense>
  )
}
