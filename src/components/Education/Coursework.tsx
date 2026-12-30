import type { CoursesBySemester } from '../../types';

interface CourseworkProps {
  school: string;
  courses: CoursesBySemester;
}

const Coursework = ({ school, courses }: CourseworkProps) => {
  return (
    <details className="disclosure mt-10 border-t border-border">
      <summary className="py-4 font-semibold">{school} coursework</summary>
      <div className="grid gap-x-12 gap-y-8 pb-4 pt-2 md:grid-cols-2">
        {Object.entries(courses)
          .reverse()
          .map(([semester, semesterCourses]) => (
            <section key={semester}>
              <h4 className="mb-1 text-muted">{semester}</h4>
              {semesterCourses
                .filter((course) => course.courseNum)
                .map((course) => (
                  <details key={course.courseNum} className="disclosure border-b border-border">
                    <summary className="py-2.5">
                      <span className="flex-1">{course.title}</span>
                      <span className="text-muted">{course.courseNum}</span>
                      <span className="w-6">{course.grade}</span>
                    </summary>
                    <p className="max-w-prose pb-4 text-muted">{course.desc}</p>
                  </details>
                ))}
            </section>
          ))}
      </div>
    </details>
  );
};

export default Coursework;
