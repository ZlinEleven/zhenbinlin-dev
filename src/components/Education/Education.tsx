import { sbuCourses } from '../../data/courses';
import schools from '../../data/education';
import { formatRange } from '../../lib/dates';
import { Section } from '../layout';
import Coursework from './Coursework';

const Education = () => {
  return (
    <Section id="education" title="Education">
      <div className="role-list">
        {schools.map((school) => (
          <article key={school.name} className="role role-static">
            <h3 className="role-company">{school.name}</h3>
            <div className="role-main">
              <p>
                {school.degree}, {school.location}
              </p>
              <p className="text-muted">{school.notes}</p>
            </div>
            <p className="role-dates">{formatRange(school.start, school.end)}</p>
          </article>
        ))}
      </div>
      <Coursework school="Stony Brook" courses={sbuCourses} />
    </Section>
  );
};

export default Education;
