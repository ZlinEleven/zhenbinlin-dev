import { campusExperiences, industryExperiences } from '../../data/experiences';
import { formatRange } from '../../lib/dates';
import type { Experience as ExperienceEntry } from '../../types';
import { Section } from '../layout';

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="bullets mt-4">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Role = ({ entry }: { entry: ExperienceEntry }) => (
  <article id={entry.id} className="entry grid gap-x-8 gap-y-2 py-8 md:grid-cols-[13rem_1fr]">
    <div className="text-muted">
      <p>{formatRange(entry.start, entry.end)}</p>
      {entry.location && <p>{entry.location}</p>}
    </div>
    <div>
      <h3 className="entry-title">{entry.company}</h3>
      <p className="mt-1 text-lg">{entry.role}</p>
      <Bullets items={entry.bullets} />
    </div>
  </article>
);

const Experience = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="entry-list">
        {industryExperiences.map((entry) => (
          <Role key={entry.id} entry={entry} />
        ))}
      </div>

      <h3 className="subsection-title mb-4 mt-16">On campus and on teams</h3>
      <div className="grid gap-x-12 md:grid-cols-2">
        {campusExperiences.map((entry) => (
          <article key={entry.id} id={entry.id} className="entry py-5">
            <h4 className="font-semibold">{entry.role}</h4>
            <p className="text-muted">
              {entry.company}, {formatRange(entry.start, entry.end)}
            </p>
            <p className="mt-2 max-w-prose">{entry.bullets.join(' ')}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
