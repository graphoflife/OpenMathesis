import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { ToastProvider } from '@openmathesis/ui'
import { useApplyAppearance, useEnvironment, resolveAppearance } from './appearance.ts'
import { FloodProvider } from './components/Flood.tsx'
import { Redirect } from './components/Redirect.tsx'
import { useApp } from './data/StoreProvider.tsx'
import type { Profile } from './data/model.ts'
import { selectActiveProfile, selectLocale, selectSettings } from './data/store.ts'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { AvatarScreen } from './personal/AvatarScreen.tsx'
import { BoardScreen } from './personal/Board.tsx'
import { activePack } from './personal/catalog.ts'
import { PacksScreen } from './packs/PacksScreen.tsx'
import { ThemeScreen } from './personal/ThemeScreen.tsx'
import { UpdatePrompt } from './pwa/UpdatePrompt.tsx'
import {
  ROUTES,
  routeToHash,
  useRoute,
  type Route,
  type RouteName,
  type TeacherRoute,
} from './router.ts'

const TeacherRoutes = lazy(() => import('./teacher/TeacherRoutes.tsx'))
const WorldScreen = __PROTOTYPES__ ? lazy(() => import('./world/WorldScreen.tsx')) : undefined
import { ExportScreen } from './screens/ExportScreen.tsx'
import { HowILearnScreen } from './screens/HowILearnScreen.tsx'
import { PrivacyScreen } from './screens/PrivacyScreen.tsx'
import {
  DeckRoute,
  MapRoute,
  WordsRoute,
  SummaryRoute,
  TopicRoute,
  UsesRoute,
} from './screens/overview/OverviewRoutes.tsx'
import {
  LearnRoute,
  LessonRoute,
  PlayPlaylistRoute,
  PracticeRoute,
  ReviewWordsRoute,
  TopicPracticeRoute,
} from './screens/practice/PracticeRoute.tsx'
import { PlaylistScreen } from './screens/playlists/PlaylistScreen.tsx'
import { PlaylistsScreen } from './screens/playlists/PlaylistsScreen.tsx'
import { TeacherCodeScreen } from './screens/TeacherCodeScreen.tsx'
import { InkSamplesRoute } from './screens/ink/InkSamplesRoute.tsx'
import { SheetListRoute, SheetRoute } from './rechenblatt/RechenblattRoutes.tsx'
import { Onboarding } from './screens/Onboarding.tsx'
import { DevRoute } from './screens/dev/DevRoute.tsx'
import { ProfileForm } from './screens/ProfileForm.tsx'
import { ProfilePicker } from './screens/ProfilePicker.tsx'
import { SettingsScreen } from './screens/SettingsScreen.tsx'
import { StudentHome } from './screens/StudentHome.tsx'
import { SubjectScreen } from './screens/SubjectScreen.tsx'
import { TeacherHome } from './screens/TeacherHome.tsx'

export function App({ showUpdatePrompt = true }: { showUpdatePrompt?: boolean }) {
  const status = useApp((s) => s.status)
  const locale = useApp(selectLocale)
  const settings = useApp(selectSettings)
  const schoolYear = useApp((s) => selectActiveProfile(s)?.schoolYear)
  const installed = useApp((s) => s.themes)
  const pack = activePack(settings, installed)
  const appearance = resolveAppearance(settings, useEnvironment(), schoolYear, pack)
  useApplyAppearance(appearance, locale)
  usePreloadContent(status === 'ready')

  if (status === 'loading') return null

  return (
    <I18nProvider locale={locale}>
      <ToastProvider>
        <FloodProvider>
          <div className="app-picture" aria-hidden="true" />
          <div className="app-backdrop" aria-hidden="true" />
          <Screens />
          {showUpdatePrompt ? <UpdatePrompt /> : null}
        </FloodProvider>
      </ToastProvider>
    </I18nProvider>
  )
}

/**
 * The packs' generators, lessons and messages are not part of the shell (they
 * load with the screens that use them). Once the first screen is shown, they
 * load in the background, so the first problem does not wait for them.
 */
function usePreloadContent(ready: boolean) {
  useEffect(() => {
    if (!ready) return
    const load = () => void import('./learning/packContent.ts')
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 3000 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = setTimeout(load, 1500)
    return () => clearTimeout(timer)
  }, [ready])
}

type ScreenOf<R extends Route> = (route: R, key: string, profile: Profile | undefined) => ReactNode

/** A screen that needs the student's profile (only reached with one, see `Screens`). */
function withProfile<R extends Route>(
  screen: (route: R, key: string, profile: Profile) => ReactNode,
): ScreenOf<R> {
  return (route, key, profile) => (profile ? screen(route, key, profile) : null)
}

/**
 * The screen of every route. Keyed by route where a new route should start a fresh screen. The
 * mapped type makes a route without a screen a type error; who may see it is `ROUTES[name].access`.
 */
const SCREENS: { readonly [N in RouteName]: ScreenOf<Extract<Route, { name: N }>> } = {
  home: withProfile((_, __, profile) => <StudentHome profile={profile} />),
  subject: (r) => <SubjectScreen id={r.id} />,
  learn: (r, key) => <LearnRoute key={key} subject={r.subject} mode={r.mode} />,
  practice: (r, key) => <PracticeRoute key={key} skill={r.skill} />,
  topic: (r, key) => <TopicRoute key={key} id={r.id} />,
  practiceTopic: (r, key) => <TopicPracticeRoute key={key} topic={r.topic} />,
  summary: (r, key) => <SummaryRoute key={key} topic={r.topic} />,
  cards: (r, key) => <DeckRoute key={key} topic={r.topic} />,
  uses: (r, key) => <UsesRoute key={key} subject={r.subject} field={r.field} />,
  map: (r, key) => <MapRoute key={key} subject={r.subject} />,
  words: (r, key) => <WordsRoute key={key} subject={r.subject} />,
  reviewWords: (r, key) => <ReviewWordsRoute key={key} subject={r.subject} />,
  howILearn: () => <HowILearnScreen />,
  rechenblatt: (_, key) => <SheetListRoute key={key} />,
  sheet: (r, key) => <SheetRoute key={key} id={r.id} />,
  settings: () => <SettingsScreen />,
  privacy: () => <PrivacyScreen />,
  themes: () => <ThemeScreen />,
  packs: () => <PacksScreen />,
  avatar: withProfile((_, __, profile) => <AvatarScreen profile={profile} />),
  board: withProfile((_, __, profile) => <BoardScreen profile={profile} />),
  world: withProfile((_, __, profile) =>
    WorldScreen ? (
      <Suspense fallback={null}>
        <WorldScreen profile={profile} />
      </Suspense>
    ) : (
      <StudentHome profile={profile} />
    ),
  ),
  export: withProfile((_, __, profile) => <ExportScreen profile={profile} />),
  teacherCode: withProfile((_, __, profile) => <TeacherCodeScreen profile={profile} />),
  lesson: (r, key) => (
    <LessonRoute
      key={key}
      mode={r.mode}
      amount={r.amount}
      exportAtEnd={r.exportAtEnd}
      topics={r.topics}
    />
  ),
  playlists: withProfile((_, __, profile) => <PlaylistsScreen profile={profile} />),
  playlist: (r, key) => <PlaylistScreen key={key} id={r.id} />,
  playPlaylist: (r, key) => <PlayPlaylistRoute key={key} id={r.id} />,
  classes: teacherScreen,
  class: teacherScreen,
  scan: teacherScreen,
  classCodes: teacherScreen,
  classStudent: teacherScreen,
  exam: teacherScreen,
  inkSamples: () => <InkSamplesRoute />,
  profiles: () => <ProfilePicker />,
  newProfile: () => <ProfileForm onBack={() => history.back()} />,
  devScenes: () => <DevRoute page="scenes" />,
  devInputs: () => <DevRoute page="inputs" />,
}

function teacherScreen(route: TeacherRoute) {
  return (
    <Suspense fallback={null}>
      <TeacherRoutes route={route} />
    </Suspense>
  )
}

function screenOf(route: Route, profile?: Profile): ReactNode {
  const screen = SCREENS[route.name] as ScreenOf<Route>
  return screen(route, routeToHash(route), profile)
}

/** Chooses the screen from the device role, the profiles and the route's access (`ROUTES`). */
function Screens() {
  const route = useRoute()
  const role = useApp((s) => s.device.role)
  const hasProfiles = useApp((s) => s.profiles.length > 0)
  const activeProfile = useApp(selectActiveProfile)
  const setRole = useApp((s) => s.setRole)
  const { access } = ROUTES[route.name]

  if (access === 'open') return screenOf(route)
  if (role === undefined) return <Onboarding />
  if (access === 'device') return screenOf(route)

  if (role === 'teacher') {
    if (access === 'teacher' || access === 'learning') return screenOf(route)
    if (route.name !== 'home') return <Redirect route={{ name: 'home' }} />
    return <TeacherHome />
  }

  // Student mode: a profile first.
  if (!hasProfiles) return <ProfileForm onBack={() => void setRole(undefined)} />
  if (route.name === 'newProfile') return screenOf(route)
  if (route.name === 'profiles' || !activeProfile) return <ProfilePicker />
  if (access === 'student' || access === 'learning') return screenOf(route, activeProfile)
  return <StudentHome profile={activeProfile} />
}
