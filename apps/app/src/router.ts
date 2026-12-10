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

export type RouteName = Route['name']

/**
 * Who may open a route (App.tsx turns this into one gate):
 * - `open`: also before onboarding (privacy, developer pages);
 * - `device`: either role, also before the first profile (settings, themes, packs, samples);
 * - `learning`: a student profile, or a teacher practising with a learner in memory;
 * - `student`: a student profile only (a teacher goes home);
 * - `teacher`: teacher mode only, loaded as its own chunk.
 */
export type RouteAccess = 'open' | 'device' | 'learning' | 'student' | 'teacher'

/**
 * A parameter that is not a plain required string: it reads a missing or unknown segment as its
 * default, and `format` returning undefined leaves the segment (and the ones after it) out.
 */
interface Codec<T> {
  readonly parse: (segment: string | undefined) => T
  readonly format: (value: T) => string | undefined
}

interface RouteSpec<R extends Route> {
  /**
   * Segments after `#/`: literals, `:key` for a required string (URI-encoded), or a key of
   * `params` for anything else.
   */
  readonly path: string
  readonly access: RouteAccess
  readonly params?: { readonly [K in Exclude<keyof R, 'name'>]?: Codec<R[K]> }
}

const MODES: readonly SessionMode[] = ['timed', 'rounds', 'endless']

function oneOf<T extends string>(values: readonly T[], fallback: T, omit?: T): Codec<T> {
  return {
    parse: (s) => values.find((v) => v === s) ?? fallback,
    format: (v) => (v === omit ? undefined : v),
  }
}

/** Endless is what `#/learn/<subject>` means. */
const mode = oneOf(MODES, 'endless', 'endless')
const optionalText: Codec<string | undefined> = {
  parse: (s) => (s ? decodeURIComponent(s) : undefined),
  format: (v) => (v ? encodeURIComponent(v) : undefined),
}

/**
 * Every route once: its path and who may open it. The mapped type makes a new route name without
 * an entry a type error; `parseRoute` and `routeToHash` follow from the paths.
 */
export const ROUTES = {
  home: { path: '', access: 'student' },
  subject: { path: 'subject/:id', access: 'learning' },
  learn: { path: 'learn/:subject/mode', access: 'learning', params: { mode } },
  practice: { path: 'practice/:skill', access: 'learning' },
  topic: { path: 'topic/:id', access: 'learning' },
  practiceTopic: { path: 'topic/:topic/practice', access: 'learning' },
  summary: { path: 'topic/:topic/summary', access: 'learning' },
  cards: { path: 'topic/:topic/cards', access: 'learning' },
  uses: { path: 'uses/:subject/field', access: 'learning', params: { field: optionalText } },
  map: { path: 'map/:subject', access: 'learning' },
  words: { path: 'words/:subject', access: 'learning' },
  reviewWords: { path: 'words/:subject/review', access: 'learning' },
  howILearn: { path: 'how-i-learn', access: 'learning' },
  rechenblatt: { path: 'rechenblatt', access: 'learning' },
  sheet: { path: 'rechenblatt/:id', access: 'learning' },
  settings: { path: 'settings', access: 'device' },
  privacy: { path: 'privacy', access: 'open' },
  themes: { path: 'themes', access: 'device' },
  packs: { path: 'packs', access: 'device' },
  avatar: { path: 'avatar', access: 'student' },
  board: { path: 'board', access: 'student' },
  world: { path: 'world', access: 'student' },
  export: { path: 'export', access: 'student' },
  teacherCode: { path: 'code', access: 'student' },
  lesson: {
    path: 'lesson/mode/amount/exportAtEnd/topics',
    access: 'student',
    params: {
      mode: { parse: mode.parse, format: (m) => m },
      amount: {
        parse: (s) => {
          const n = Number(s ?? '0')
          return Number.isInteger(n) && n >= 0 ? n : 0
        },
        format: String,
      },
      exportAtEnd: { parse: (s) => s === 'export', format: (e) => (e ? 'export' : 'stay') },
      topics: {
        parse: (s) => (s ?? '').split(',').filter(Boolean).map(decodeURIComponent),
        format: (t) => t.map(encodeURIComponent).join(','),
      },
    },
  },
  playlists: { path: 'playlists', access: 'student' },
  playlist: { path: 'playlists/:id', access: 'student' },
  playPlaylist: { path: 'playlists/:id/play', access: 'student' },
  classes: { path: 'classes', access: 'teacher' },
  class: {
    path: 'class/:id/view',
    access: 'teacher',
    params: {
      view: {
        parse: (s) => CLASS_VIEWS.find((v) => v === s && v !== 'grid'),
        format: (v) => (v === 'grid' ? undefined : v),
      },
    },
  },
  scan: { path: 'class/:classId/scan', access: 'teacher' },
  classCodes: {
    path: 'class/:classId/codes/tab',
    access: 'teacher',
    params: { tab: oneOf(CODES_TABS, 'class') },
  },
  classStudent: { path: 'class/:classId/student/:student', access: 'teacher' },
  exam: { path: 'exam', access: 'teacher' },
  inkSamples: { path: 'ink/samples', access: 'device' },
  profiles: { path: 'profiles', access: 'student' },
  newProfile: { path: 'profiles/new', access: 'student' },
  devScenes: { path: 'dev/scenes', access: 'open' },
  devInputs: { path: 'dev/inputs', access: 'open' },
} satisfies { readonly [N in RouteName]: RouteSpec<Extract<Route, { name: N }>> }

/** The class screens of teacher mode (access `teacher`), loaded as their own chunk. */
export type TeacherRoute = Extract<
  Route,
  {
    name: {
      [N in RouteName]: (typeof ROUTES)[N]['access'] extends 'teacher' ? N : never
    }[RouteName]
  }
>

type Segment =
  | { readonly kind: 'literal'; readonly text: string }
  | { readonly kind: 'text'; readonly key: string }
  | { readonly kind: 'codec'; readonly key: string; readonly codec: Codec<unknown> }

interface Pattern {
  readonly name: RouteName
  readonly segments: readonly Segment[]
}

const PATTERNS: readonly Pattern[] = Object.entries(ROUTES)
  .map(([name, spec]: [string, RouteSpec<Route>]) => ({
    name: name as RouteName,
    segments: spec.path
      .split('/')
      .filter(Boolean)
      .map((part): Segment => {
        if (part.startsWith(':')) return { kind: 'text', key: part.slice(1) }
        const codec = (spec.params as Record<string, Codec<unknown>> | undefined)?.[part]
        return codec ? { kind: 'codec', key: part, codec } : { kind: 'literal', text: part }
      }),
  }))
  // The longest and most literal path first, so `topic/:topic/summary` wins over `topic/:id`.
  .sort(
    (a, b) =>
      b.segments.length - a.segments.length ||
      b.segments.filter((s) => s.kind === 'literal').length -
        a.segments.filter((s) => s.kind === 'literal').length,
  )

function match(pattern: Pattern, parts: readonly string[]): Route | undefined {
  const route: Record<string, unknown> = { name: pattern.name }
  for (const [i, segment] of pattern.segments.entries()) {
    const part = parts[i]
    if (segment.kind === 'literal') {
      if (part !== segment.text) return undefined
    } else if (segment.kind === 'text') {
      if (!part) return undefined
      route[segment.key] = decodeURIComponent(part)
    } else {
      const value = segment.codec.parse(part)
      if (value !== undefined) route[segment.key] = value
    }
  }
  // The table is typed against `Route`, and router.test.ts round-trips every entry.
  return route as unknown as Route
}

/** The route of a hash; anything unknown is home. Segments after a route's path are ignored. */
export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/')
  for (const pattern of PATTERNS) {
    const route = match(pattern, parts)
    if (route) return route
  }
  return { name: 'home' }
}

export function routeToHash(route: Route): string {
  const values = route as unknown as Record<string, unknown>
  const parts: string[] = []
  for (const segment of PATTERNS.find((p) => p.name === route.name)!.segments) {
    if (segment.kind === 'literal') parts.push(segment.text)
    else if (segment.kind === 'text') parts.push(encodeURIComponent(String(values[segment.key])))
    else {
      const text = segment.codec.format(values[segment.key])
      if (text === undefined) break
      parts.push(text)
    }
  }
  return `#/${parts.join('/')}`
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
