import { describe, expect, expectTypeOf, it } from 'vitest'
import { parseRoute, ROUTES, routeToHash, type Route, type TeacherRoute } from './router.ts'

const EXAMPLES: Route[] = [
  { name: 'home' },
  { name: 'subject', id: 'math' },
  { name: 'learn', subject: 'math', mode: 'timed' },
  { name: 'learn', subject: 'math', mode: 'rounds' },
  { name: 'learn', subject: 'math', mode: 'endless' },
  { name: 'practice', skill: 'frac.add.unlike' },
  { name: 'topic', id: 'frac.add-sub' },
  { name: 'practiceTopic', topic: 'frac.add-sub' },
  { name: 'summary', topic: 'frac.add-sub' },
  { name: 'cards', topic: 'nmg.farm-animals' },
  { name: 'uses', subject: 'math' },
  { name: 'uses', subject: 'math', field: 'food' },
  { name: 'map', subject: 'math' },
  { name: 'words', subject: 'nl' },
  { name: 'reviewWords', subject: 'nl' },
  { name: 'howILearn' },
  { name: 'rechenblatt' },
  { name: 'sheet', id: '0a1b2c3d4e5f' },
  { name: 'sheet', id: 'scratch-0a1b2c3d4e5f' },
  { name: 'settings' },
  { name: 'privacy' },
  { name: 'themes' },
  { name: 'avatar' },
  { name: 'board' },
  { name: 'inkSamples' },
  { name: 'profiles' },
  { name: 'newProfile' },
  { name: 'devScenes' },
  { name: 'devInputs' },
  { name: 'export' },
  { name: 'teacherCode' },
  {
    name: 'lesson',
    mode: 'timed',
    amount: 20,
    exportAtEnd: true,
    topics: ['frac.add-sub', 'num.order'],
  },
  { name: 'lesson', mode: 'endless', amount: 0, exportAtEnd: false, topics: [] },
  { name: 'playlists' },
  { name: 'playlist', id: 'p1' },
  { name: 'playPlaylist', id: 'p1' },
  { name: 'classCodes', classId: 'c1', tab: 'goals' },
  { name: 'classes' },
  { name: 'exam' },
  { name: 'class', id: 'c1' },
  { name: 'class', id: 'c1', view: 'needs' },
  { name: 'class', id: 'c1', view: 'groups' },
  { name: 'scan', classId: 'c1' },
  { name: 'classStudent', classId: 'c1', student: '0a1b2c3d4e5f' },
  { name: 'packs' },
  { name: 'world' },
  { name: 'topic', id: 'a/b c' },
]

describe('router', () => {
  it.each(EXAMPLES)('round-trips %j', (route) => {
    expect(parseRoute(routeToHash(route))).toEqual(route)
  })

  it('takes the teacher routes from the table', () => {
    expectTypeOf<TeacherRoute['name']>().toEqualTypeOf<
      'classes' | 'class' | 'scan' | 'classCodes' | 'classStudent' | 'exam'
    >()
  })

  it('has an example for every route of the table', () => {
    expect(new Set(EXAMPLES.map((r) => r.name))).toEqual(new Set(Object.keys(ROUTES)))
  })

  it('keeps the hashes the app has always written', () => {
    expect(routeToHash({ name: 'home' })).toBe('#/')
    expect(routeToHash({ name: 'learn', subject: 'math', mode: 'endless' })).toBe('#/learn/math')
    expect(routeToHash({ name: 'class', id: 'c1', view: 'grid' })).toBe('#/class/c1')
    expect(
      routeToHash({ name: 'lesson', mode: 'endless', amount: 0, exportAtEnd: false, topics: [] }),
    ).toBe('#/lesson/endless/0/stay/')
    expect(routeToHash({ name: 'classCodes', classId: 'c 1', tab: 'class' })).toBe(
      '#/class/c%201/codes/class',
    )
    expect(parseRoute('#/class/c1/codes')).toEqual({
      name: 'classCodes',
      classId: 'c1',
      tab: 'class',
    })
    expect(parseRoute('#/class/c1/student')).toEqual({ name: 'class', id: 'c1' })
    expect(parseRoute('#/lesson')).toEqual({
      name: 'lesson',
      mode: 'endless',
      amount: 0,
      exportAtEnd: false,
      topics: [],
    })
    expect(parseRoute('#/topic/t1/nonsense')).toEqual({ name: 'topic', id: 't1' })
    expect(parseRoute('#/ink/other')).toEqual({ name: 'home' })
  })

  it('treats unknown or empty hashes as home', () => {
    expect(parseRoute('')).toEqual({ name: 'home' })
    expect(parseRoute('#/nowhere')).toEqual({ name: 'home' })
    expect(parseRoute('#/subject/')).toEqual({ name: 'home' })
    expect(parseRoute('#/topic/')).toEqual({ name: 'home' })
    expect(parseRoute('#/map')).toEqual({ name: 'home' })
    expect(parseRoute('#/rechenblatt/')).toEqual({ name: 'rechenblatt' })
    expect(parseRoute('#/learn/math/sometimes')).toEqual({
      name: 'learn',
      subject: 'math',
      mode: 'endless',
    })
  })
})
