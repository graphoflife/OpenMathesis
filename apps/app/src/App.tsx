import { ToastProvider } from '@openmathesis/ui'
import { useApplyAppearance, useEnvironment, resolveAppearance } from './appearance.ts'
import { FloodProvider } from './components/Flood.tsx'
import { Redirect } from './components/Redirect.tsx'
import { useApp } from './data/StoreProvider.tsx'
import { selectActiveProfile, selectLocale, selectSettings } from './data/store.ts'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { UpdatePrompt } from './pwa/UpdatePrompt.tsx'
import { routeToHash, useRoute } from './router.ts'
import { LearnRoute, PracticeRoute } from './screens/practice/PracticeRoute.tsx'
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
  const appearance = resolveAppearance(settings, useEnvironment(), schoolYear)
  useApplyAppearance(appearance, locale)

  if (status === 'loading') return null

  return (
    <I18nProvider locale={locale}>
      <ToastProvider>
        <FloodProvider>
          <Screens />
          {showUpdatePrompt ? <UpdatePrompt /> : null}
        </FloodProvider>
      </ToastProvider>
    </I18nProvider>
  )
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
  if (role === undefined) return <Onboarding />

  if (route.name === 'settings') return <SettingsScreen />

  if (role === 'teacher') {
    if (route.name === 'subject') return <SubjectScreen id={route.id} />
    if (route.name === 'practice') return <PracticeRoute key={route.skill} skill={route.skill} />
    if (route.name === 'learn')
      return <LearnRoute key={routeToHash(route)} subject={route.subject} mode={route.mode} />
    if (route.name !== 'home') return <Redirect route={{ name: 'home' }} />
    return <TeacherHome />
  }

  // Student mode.
  if (!hasProfiles) return <ProfileForm onBack={() => void setRole(undefined)} />
  if (route.name === 'newProfile') return <ProfileForm onBack={() => history.back()} />
  if (route.name === 'profiles' || !activeProfile) return <ProfilePicker />
  if (route.name === 'subject') return <SubjectScreen id={route.id} />
  if (route.name === 'practice') return <PracticeRoute key={route.skill} skill={route.skill} />
  if (route.name === 'learn')
    return <LearnRoute key={routeToHash(route)} subject={route.subject} mode={route.mode} />
  return <StudentHome profile={activeProfile} />
}
