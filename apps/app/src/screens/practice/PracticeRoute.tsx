import { lazy, Suspense } from 'react'
import type { SessionMode } from '@openmathesis/engine'

/** The practice screens with the engine, KaTeX and the widgets live in their own chunk. */
const PracticeScreen = lazy(() =>
  import('./PracticeScreen.tsx').then((m) => ({ default: m.PracticeScreen })),
)
const TopicPracticeScreen = lazy(() =>
  import('./PracticeScreen.tsx').then((m) => ({ default: m.TopicPracticeScreen })),
)
const LearnScreen = lazy(() =>
  import('./PracticeScreen.tsx').then((m) => ({ default: m.LearnScreen })),
)

export function PracticeRoute({ skill }: { skill: string }) {
  return (
    <Suspense fallback={null}>
      <PracticeScreen skill={skill} />
    </Suspense>
  )
}

export function LearnRoute({ subject, mode }: { subject: string; mode: SessionMode }) {
  return (
    <Suspense fallback={null}>
      <LearnScreen subject={subject} mode={mode} />
    </Suspense>
  )
}

export function TopicPracticeRoute({ topic }: { topic: string }) {
  return (
    <Suspense fallback={null}>
      <TopicPracticeScreen topic={topic} />
    </Suspense>
  )
}
