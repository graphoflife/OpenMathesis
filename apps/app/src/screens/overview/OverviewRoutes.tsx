import { lazy, Suspense } from 'react'

/** The topic page (with the lessons and KaTeX) and the skill map load in their own chunks. */
const TopicScreen = lazy(() =>
  import('../topic/TopicScreen.tsx').then((m) => ({ default: m.TopicScreen })),
)
const SkillMapScreen = lazy(() =>
  import('../map/SkillMapScreen.tsx').then((m) => ({ default: m.SkillMapScreen })),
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
