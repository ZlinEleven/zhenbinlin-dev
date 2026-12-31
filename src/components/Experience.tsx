import { campusExperiences, industryExperiences } from '../data/experiences';
import { formatRange } from '../lib/dates';
import type { Experience as Role } from '../types';
import { Section } from './layout';
import { Details } from './ui';

const Timeline = ({ roles }: { roles: Role[] }) => {
  return (
    <ol className="timeline">
      {roles.map(({ id, icon: Icon, company, role, location, start, end, summary, bullets, open }) => (
        <li key={id} className="timeline-item">
          <p className="timeline-date">{formatRange(start, end)}</p>
          <span className="timeline-node" aria-hidden="true">
            <Icon size={22} strokeWidth={1.75} />
          </span>
          <div className="timeline-card">
            <Details id={id} bullets={bullets} open={open}>
              <h3 className="text-xl font-semibold">{company}</h3>
              <p className="text-muted">{location ? `${role} in ${location}` : role}</p>
              <p className="mt-3 text-balance font-medium">{summary}</p>
            </Details>
          </div>
        </li>
      ))}
    </ol>
  );
};

const Experience = () => {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Production systems at Capital One, Amazon, and Angi."
      tinted
    >
      <Timeline roles={industryExperiences} />
      <details className="beyond">
        <summary>
          <span className="beyond-show">Show beyond work</span>
          <span className="beyond-hide">Hide beyond work</span>
        </summary>
        <Timeline roles={campusExperiences} />
      </details>
    </Section>
  );
};

export default Experience;
