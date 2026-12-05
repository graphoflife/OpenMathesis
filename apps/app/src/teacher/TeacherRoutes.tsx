/**
 * Teacher mode's class screens, loaded as their own chunk (PLAN.md 5: lazy
 * chunks for teacher mode): classes, a class's dashboard, the scan station
 * and a student's sheet.
 */
import type { TeacherRoute } from '../router.ts'
import { ClassScreen } from './ClassScreen.tsx'
import { ClassesScreen } from './ClassesScreen.tsx'
import { ScanStation } from './ScanStation.tsx'
import { StudentScreen } from './StudentScreen.tsx'

export default function TeacherRoutes({ route }: { route: TeacherRoute }) {
  switch (route.name) {
    case 'classes':
      return <ClassesScreen />
    case 'class':
      return <ClassScreen key={route.id} id={route.id} view={route.view} />
    case 'scan':
      return <ScanStation key={route.classId} classId={route.classId} />
    case 'classStudent':
      return <StudentScreen key={route.student} classId={route.classId} student={route.student} />
  }
}
