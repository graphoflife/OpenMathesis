/**
 * Teacher mode's class screens, loaded as their own chunk (PLAN.md 5: lazy
 * chunks for teacher mode): classes, a class's dashboard, the scan station,
 * a student's sheet, the class's codes and the exam composer.
 */
import type { TeacherRoute } from '../router.ts'
import { ClassCodes } from './ClassCodes.tsx'
import { ClassScreen } from './ClassScreen.tsx'
import { ClassesScreen } from './ClassesScreen.tsx'
import { ExamScreen } from './ExamScreen.tsx'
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
    case 'classCodes':
      return <ClassCodes key={route.classId} classId={route.classId} tab={route.tab} />
    case 'exam':
      return <ExamScreen />
    case 'classStudent':
      return <StudentScreen key={route.student} classId={route.classId} student={route.student} />
  }
}
