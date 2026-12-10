import { useSyncExternalStore } from 'react'
import type { SessionMode } from '@openmathesis/engine'

/**
 * Hash-based routes. Hash routing needs no server rewrites, so the same build
 * works as a PWA, inside Tauri and inside Capacitor.
 */
export type Route =
  | { name: 'home' }
  | { name: 'subject'; id: string }
  /**
   * A session where the learning engine chooses (PLAN.md 8.4); calibration first when needed.
   * `subject` "all" mixes every subject (the home page). Without a mode in the hash: endless.
   */
  | { name: 'learn'; subject: string; mode: SessionMode }
  /** A round inside one skill, chosen on the topic page. */
  | { name: 'practice'; skill: string }
  /** The topic page: its skills with levels, lessons to read, goal (PLAN.md section 12). */
  | { name: 'topic'; id: string }
  /** A round inside one topic, the engine choosing among its skills. */
  | { name: 'practiceTopic'; topic: string }
  /** A topic's summary to read and print (PLAN.md section 12). */
  | { name: 'summary'; topic: string }
  /** A topic's deck of cards (Lernkarten): collected and still to find, to flip and hear. */
  | { name: 'cards'; topic: string }
  /** "Where maths is used": the uses cards by area of life and work. */
  | { name: 'uses'; subject: string; field?: string }
  /** The skill map: prerequisites as a graph, by school year. */
  | { name: 'map'; subject: string }
  /** The words and cards met in a subject ("Meine Wörter"), and a session of the due ones. */
  | { name: 'words'; subject: string }
  | { name: 'reviewWords'; subject: string }
  /** "How I learn" (PLAN.md 8.7): the traits in plain words, with the student's own settings. */
  | { name: 'howILearn' }
  /** The Rechenblatt (PLAN.md section 12): the list of sheets, and one sheet. */
  | { name: 'rechenblatt' }
  | { name: 'sheet'; id: string }
  | { name: 'settings' }
  /** The privacy statement in plain words (phase 10); open before onboarding too. */
  | { name: 'privacy' }
  /** Personal space (phase 7): themes with import, the avatar builder, the sticker board. */
  | { name: 'themes' }
  /** Learning packs (phase 8): the installed content packs, loading and removing one. */
  | { name: 'packs' }
  | { name: 'avatar' }
  | { name: 'board' }
  | { name: 'world' }
  /** "My progress": the export code for the teacher (PLAN.md 10.1). Students only. */
  | { name: 'export' }
  /** "Code from my teacher" (PLAN.md 10.1): scan or type a teacher code. Students only. */
  | { name: 'teacherCode' }
  /** A class session from a teacher code (PLAN.md 8.4); `topics` empty means all. */
  | {
      name: 'lesson'
      mode: SessionMode
      amount: number
      exportAtEnd: boolean
      topics: string[]
    }
  /** Playlists (PLAN.md 8.10): the list with the Wochenplan, one playlist, playing one. */
  | { name: 'playlists' }
  | { name: 'playlist'; id: string }
  | { name: 'playPlaylist'; id: string }
  /** Teacher mode (PLAN.md 10.1): classes, a class's dashboard, the scan station, a student. */
  | { name: 'classes' }
  | { name: 'class'; id: string; view?: ClassViewName }
  | { name: 'scan'; classId: string }
  /** The teacher's codes for a class: class, session, goals (year plan), playlist board. */
  | { name: 'classCodes'; classId: string; tab: CodesTab }
  | { name: 'classStudent'; classId: string; student: string }
  /** Exams and worksheets as PDF (PLAN.md 10.2). Teachers only. */
  | { name: 'exam' }
  /** Collecting handwriting samples (PLAN.md 9, gate G2), from the settings. */
  | { name: 'inkSamples' }
  | { name: 'profiles' }
  | { name: 'newProfile' }
  /** Developer pages for design review, not linked from the app. */
  | { name: 'devScenes' }
  | { name: 'devInputs' }

export type CodesTab = 'class' | 'session' | 'goals' | 'board' | 'quests'
const CODES_TABS: readonly CodesTab[] = ['class', 'session', 'goals', 'board', 'quests']

/** The dashboard's views: the grid, what the class needs, groups. */
export type ClassViewName = 'grid' | 'needs' | 'groups'
const CLASS_VIEWS: readonly ClassViewName[] = ['grid', 'needs', 'groups']

/** The class screens of teacher mode, loaded as their own chunk. */
export type TeacherRoute = Extract<
  Route,
  { name: 'classes' | 'class' | 'scan' | 'classStudent' | 'classCodes' | 'exam' }
>

export function isTeacherRoute(route: Route): route is TeacherRoute {
  return (
    route.name === 'classes' ||
    route.name === 'class' ||
    route.name === 'scan' ||
    route.name === 'classStudent' ||
    route.name === 'classCodes' ||
    route.name === 'exam'
  )
}

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#\/?/, '')
  const [first, second, third, fourth, ...rest] = path.split('/')
  switch (first) {
    case 'subject':
      return second ? { name: 'subject', id: decodeURIComponent(second) } : { name: 'home' }
    case 'learn':
      return second
        ? { name: 'learn', subject: decodeURIComponent(second), mode: modeOf(third) }
        : { name: 'home' }
    case 'practice':
      return second ? { name: 'practice', skill: decodeURIComponent(second) } : { name: 'home' }
    case 'topic':
      if (!second) return { name: 'home' }
      if (third === 'practice') return { name: 'practiceTopic', topic: decodeURIComponent(second) }
      if (third === 'summary') return { name: 'summary', topic: decodeURIComponent(second) }
      if (third === 'cards') return { name: 'cards', topic: decodeURIComponent(second) }
      return { name: 'topic', id: decodeURIComponent(second) }
    case 'uses':
      if (!second) return { name: 'home' }
      return third
        ? { name: 'uses', subject: decodeURIComponent(second), field: decodeURIComponent(third) }
        : { name: 'uses', subject: decodeURIComponent(second) }
    case 'map':
      return second ? { name: 'map', subject: decodeURIComponent(second) } : { name: 'home' }
    case 'words':
      if (!second) return { name: 'home' }
      return third === 'review'
        ? { name: 'reviewWords', subject: decodeURIComponent(second) }
        : { name: 'words', subject: decodeURIComponent(second) }
    case 'how-i-learn':
      return { name: 'howILearn' }
    case 'rechenblatt':
      return second ? { name: 'sheet', id: decodeURIComponent(second) } : { name: 'rechenblatt' }
    case 'settings':
      return { name: 'settings' }
    case 'privacy':
      return { name: 'privacy' }
    case 'themes':
      return { name: 'themes' }
    case 'packs':
      return { name: 'packs' }
    case 'avatar':
      return { name: 'avatar' }
    case 'board':
      return { name: 'board' }
    case 'world':
      return { name: 'world' }
    case 'export':
      return { name: 'export' }
    case 'code':
      return { name: 'teacherCode' }
    case 'lesson': {
      const amount = Number(third ?? '0')
      return {
        name: 'lesson',
        mode: modeOf(second),
        amount: Number.isInteger(amount) && amount >= 0 ? amount : 0,
        exportAtEnd: fourth === 'export',
        topics: (rest[0] ?? '').split(',').filter(Boolean).map(decodeURIComponent),
      }
    }
    case 'playlists':
      if (!second) return { name: 'playlists' }
      return third === 'play'
        ? { name: 'playPlaylist', id: decodeURIComponent(second) }
        : { name: 'playlist', id: decodeURIComponent(second) }
    case 'classes':
      return { name: 'classes' }
    case 'exam':
      return { name: 'exam' }
    case 'class': {
      if (!second) return { name: 'classes' }
      const id = decodeURIComponent(second)
      if (third === 'scan') return { name: 'scan', classId: id }
      if (third === 'codes') {
        const tab = CODES_TABS.find((x) => x === fourth) ?? 'class'
        return { name: 'classCodes', classId: id, tab }
      }
      if (third === 'student' && fourth) {
        return { name: 'classStudent', classId: id, student: decodeURIComponent(fourth) }
      }
      const view = CLASS_VIEWS.find((v) => v === third)
      return view && view !== 'grid' ? { name: 'class', id, view } : { name: 'class', id }
    }
    case 'ink':
      return second === 'samples' ? { name: 'inkSamples' } : { name: 'home' }
    case 'profiles':
      return second === 'new' ? { name: 'newProfile' } : { name: 'profiles' }
    case 'dev':
      if (second === 'scenes') return { name: 'devScenes' }
      return second === 'inputs' ? { name: 'devInputs' } : { name: 'home' }
    default:
      return { name: 'home' }
  }
}

const MODES: readonly SessionMode[] = ['timed', 'rounds', 'endless']

function modeOf(part: string | undefined): SessionMode {
  return MODES.find((m) => m === part) ?? 'endless'
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/'
    case 'subject':
      return `#/subject/${encodeURIComponent(route.id)}`
    case 'learn':
      return `#/learn/${encodeURIComponent(route.subject)}${route.mode === 'endless' ? '' : `/${route.mode}`}`
    case 'practice':
      return `#/practice/${encodeURIComponent(route.skill)}`
    case 'topic':
      return `#/topic/${encodeURIComponent(route.id)}`
    case 'practiceTopic':
      return `#/topic/${encodeURIComponent(route.topic)}/practice`
    case 'summary':
      return `#/topic/${encodeURIComponent(route.topic)}/summary`
    case 'cards':
      return `#/topic/${encodeURIComponent(route.topic)}/cards`
    case 'uses':
      return `#/uses/${encodeURIComponent(route.subject)}${route.field ? `/${encodeURIComponent(route.field)}` : ''}`
    case 'map':
      return `#/map/${encodeURIComponent(route.subject)}`
    case 'words':
      return `#/words/${encodeURIComponent(route.subject)}`
    case 'reviewWords':
      return `#/words/${encodeURIComponent(route.subject)}/review`
    case 'howILearn':
      return '#/how-i-learn'
    case 'rechenblatt':
      return '#/rechenblatt'
    case 'sheet':
      return `#/rechenblatt/${encodeURIComponent(route.id)}`
    case 'settings':
      return '#/settings'
    case 'privacy':
      return '#/privacy'
    case 'themes':
      return '#/themes'
    case 'packs':
      return '#/packs'
    case 'avatar':
      return '#/avatar'
    case 'board':
      return '#/board'
    case 'world':
      return '#/world'
    case 'export':
      return '#/export'
    case 'teacherCode':
      return '#/code'
    case 'lesson':
      return `#/lesson/${route.mode}/${route.amount}/${route.exportAtEnd ? 'export' : 'stay'}/${route.topics.map(encodeURIComponent).join(',')}`
    case 'playlists':
      return '#/playlists'
    case 'playlist':
      return `#/playlists/${encodeURIComponent(route.id)}`
    case 'playPlaylist':
      return `#/playlists/${encodeURIComponent(route.id)}/play`
    case 'classes':
      return '#/classes'
    case 'exam':
      return '#/exam'
    case 'class':
      return `#/class/${encodeURIComponent(route.id)}${route.view && route.view !== 'grid' ? `/${route.view}` : ''}`
    case 'scan':
      return `#/class/${encodeURIComponent(route.classId)}/scan`
    case 'classCodes':
      return `#/class/${encodeURIComponent(route.classId)}/codes/${route.tab}`
    case 'classStudent':
      return `#/class/${encodeURIComponent(route.classId)}/student/${encodeURIComponent(route.student)}`
    case 'inkSamples':
      return '#/ink/samples'
    case 'profiles':
      return '#/profiles'
    case 'newProfile':
      return '#/profiles/new'
    case 'devScenes':
      return '#/dev/scenes'
    case 'devInputs':
      return '#/dev/inputs'
  }
}

/** History entries created by `navigate` carry this marker, so `goBack` knows it stays in the app. */
interface InAppState {
  openmathesis: true
}

function isInAppState(state: unknown): state is InAppState {
  return typeof state === 'object' && state !== null && 'openmathesis' in state
}

export function navigate(route: Route, options: { replace?: boolean } = {}): void {
  const hash = routeToHash(route)
  const state: InAppState = { openmathesis: true }
  if (options.replace) history.replaceState(history.state, '', hash)
  else history.pushState(state, '', hash)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
  window.scrollTo({ top: 0 })
}

/** Steps back if the previous screen was inside the app, otherwise goes to `fallback`. */
export function goBack(fallback: Route = { name: 'home' }): void {
  if (isInAppState(history.state)) history.back()
  else navigate(fallback, { replace: true })
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return parseRoute(hash)
}
