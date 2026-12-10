import { lazy, Suspense, useEffect } from 'react'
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
import { isTeacherRoute, routeToHash, useRoute, type Route } from './router.ts'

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

/** Chooses the screen from the device role, the profiles and the route. */
function Screens() {
  const route = useRoute()
  const role = useApp((s) => s.device.role)
  const hasProfiles = useApp((s) => s.profiles.length > 0)
  const activeProfile = useApp(selectActiveProfile)
  const setRole = useApp((s) => s.setRole)

  if (route.name === 'devScenes') return <DevRoute page="scenes" />
  if (route.name === 'devInputs') return <DevRoute page="inputs" />
  if (route.name === 'privacy') return <PrivacyScreen />
  if (role === undefined) return <Onboarding />

  if (route.name === 'settings') return <SettingsScreen />
  if (route.name === 'themes') return <ThemeScreen />
  if (route.name === 'packs') return <PacksScreen />
  if (route.name === 'inkSamples') return <InkSamplesRoute />

  if (role === 'teacher') {
    if (isTeacherRoute(route)) {
      return (
        <Suspense fallback={null}>
          <TeacherRoutes route={route} />
        </Suspense>
      )
    }
    const screen = learningScreen(route)
    if (screen) return screen
    if (route.name !== 'home') return <Redirect route={{ name: 'home' }} />
    return <TeacherHome />
  }

  // Student mode.
  if (!hasProfiles) return <ProfileForm onBack={() => void setRole(undefined)} />
  if (route.name === 'newProfile') return <ProfileForm onBack={() => history.back()} />
  if (route.name === 'profiles' || !activeProfile) return <ProfilePicker />
  if (route.name === 'export') return <ExportScreen profile={activeProfile} />
  if (route.name === 'avatar') return <AvatarScreen profile={activeProfile} />
  if (route.name === 'board') return <BoardScreen profile={activeProfile} />
  if (route.name === 'world' && WorldScreen) {
    return (
      <Suspense fallback={null}>
        <WorldScreen profile={activeProfile} />
      </Suspense>
    )
  }
  const student = studentScreen(route, activeProfile)
  if (student) return student
  return learningScreen(route) ?? <StudentHome profile={activeProfile} />
}

/** Screens only a student profile has: teacher codes, class sessions, playlists. */
function studentScreen(route: Route, profile: Profile) {
  const key = routeToHash(route)
  switch (route.name) {
    case 'teacherCode':
      return <TeacherCodeScreen profile={profile} />
    case 'lesson':
      return (
        <LessonRoute
          key={key}
          mode={route.mode}
          amount={route.amount}
          exportAtEnd={route.exportAtEnd}
          topics={route.topics}
        />
      )
    case 'playlists':
      return <PlaylistsScreen profile={profile} />
    case 'playlist':
      return <PlaylistScreen key={key} id={route.id} />
    case 'playPlaylist':
      return <PlayPlaylistRoute key={key} id={route.id} />
    default:
      return undefined
  }
}

/**
 * The subject, topic, map and practice screens: the same for a student and a
 * teacher (who practises with a learner in memory). Keyed by route, so a new
 * route starts a fresh screen.
 */
function learningScreen(route: Route) {
  const key = routeToHash(route)
  switch (route.name) {
    case 'subject':
      return <SubjectScreen id={route.id} />
    case 'topic':
      return <TopicRoute key={key} id={route.id} />
    case 'map':
      return <MapRoute key={key} subject={route.subject} />
    case 'words':
      return <WordsRoute key={key} subject={route.subject} />
    case 'reviewWords':
      return <ReviewWordsRoute key={key} subject={route.subject} />
    case 'summary':
      return <SummaryRoute key={key} topic={route.topic} />
    case 'cards':
      return <DeckRoute key={key} topic={route.topic} />
    case 'uses':
      return <UsesRoute key={key} subject={route.subject} field={route.field} />
    case 'howILearn':
      return <HowILearnScreen />
    case 'rechenblatt':
      return <SheetListRoute key={key} />
    case 'sheet':
      return <SheetRoute key={key} id={route.id} />
    case 'practice':
      return <PracticeRoute key={key} skill={route.skill} />
    case 'practiceTopic':
      return <TopicPracticeRoute key={key} topic={route.topic} />
    case 'learn':
      return <LearnRoute key={key} subject={route.subject} mode={route.mode} />
    default:
      return undefined
  }
}
