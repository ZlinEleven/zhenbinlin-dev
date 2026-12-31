import type { CoursesBySemester } from '../../types';

interface CourseworkProps {
  school: string;
  courses: CoursesBySemester;
}

/** Newest academic year first, with each year's fall before its spring so they sit left and right. */
const bySchoolYear = ([a]: [string, unknown], [b]: [string, unknown]) => {
  const schoolYear = (semester: string) =>
    Number(semester.match(/\d{4}/)?.[0]) - (semester.startsWith('Spring') ? 1 : 0);
  return schoolYear(b) - schoolYear(a) || Number(a.startsWith('Spring')) - Number(b.startsWith('Spring'));
};

const Coursework = ({ school, courses }: CourseworkProps) => {
  return (
    <details className="disclosure mt-6">
      <summary className="py-2 font-medium text-navy">{school} coursework</summary>
      <div className="grid gap-x-12 gap-y-8 pb-4 pt-2 md:grid-cols-2">
        {Object.entries(courses)
          .sort(bySchoolYear)
          .map(([semester, semesterCourses]) => (
            <section key={semester}>
              <h4 className="mb-1 text-muted">{semester}</h4>
              {semesterCourses
                .filter((course) => course.courseNum)
                .map((course) =>
                  course.desc ? (
                    <details key={course.courseNum} className="disclosure border-b border-line">
                      <summary className="py-2.5">
                        <span className="flex-1">{course.title}</span>
                        <span className="text-muted">{course.courseNum}</span>
                        <span className="w-6">{course.grade}</span>
                      </summary>
                      <p className="max-w-prose pb-4 text-muted">{course.desc}</p>
                    </details>
                  ) : (
                    <p key={course.courseNum} className="flex gap-3 border-b border-line py-2.5">
                      <span className="flex-1">{course.title}</span>
                      <span className="text-muted">{course.courseNum}</span>
                      <span className="w-6">{course.grade}</span>
                    </p>
                  ),
                )}
            </section>
          ))}
      </div>
    </details>
  );
};

export default Coursework;
