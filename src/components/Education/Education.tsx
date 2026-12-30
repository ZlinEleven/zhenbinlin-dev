import { sbuCourses } from '../../data/courses';
import schools from '../../data/education';
import { formatRange } from '../../lib/dates';
import { Section } from '../layout';
import Coursework from './Coursework';

const Education = () => {
  return (
    <Section id="education" title="Education" className="bg-background">
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {schools.map((school) => (
          <article key={school.id} id={school.id} className="entry flex gap-5 py-4">
            <img
              src={school.logo}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0 object-contain"
            />
            <div>
              <h3 className="text-xl font-semibold">{school.name}</h3>
              <p className="mt-1 text-lg">{school.degree}</p>
              <p className="mt-1 text-muted">
                {formatRange(school.start, school.end)}, {school.location}
              </p>
              <ul className="mt-4 space-y-1">
                {school.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <Coursework school="Stony Brook" courses={sbuCourses} />
    </Section>
  );
};

export default Education;
