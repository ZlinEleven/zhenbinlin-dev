import { gtCourses, sbuCourses } from '../../data/courses';
import schools from '../../data/education';
import { Section } from '../layout';
import Coursework from './Coursework';

const Education = () => {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="Undergraduate at Stony Brook, graduate study at Georgia Tech."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {schools.map((school) => (
          <article
            key={school.name}
            className="rounded-2xl p-6 sm:p-8"
            style={{ backgroundColor: school.tint }}
          >
            <img src={school.logo} alt="" width={80} height={80} className="size-20" />
            <h3 className="mt-5 text-xl font-semibold">{school.name}</h3>
            <p>
              {school.degree}, {school.location}
            </p>
            <p>{school.dates}</p>
            <ul className="mt-4 space-y-1">
              {school.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Coursework school="Georgia Tech" courses={gtCourses} />
      <Coursework school="Stony Brook" courses={sbuCourses} />
    </Section>
  );
};

export default Education;
