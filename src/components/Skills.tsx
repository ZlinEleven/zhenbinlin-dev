import { useState, type PointerEvent, type ReactNode } from 'react';
import { industryExperiences } from '../data/experiences';
import projects from '../data/projects';
import { otherSkills, skills, type Skill } from '../data/skills';
import { Section } from './layout';

interface Place {
  id: string;
  name: string;
  skills: Skill[];
}

const jobs: Place[] = industryExperiences.map((job) => ({ ...job, name: job.shortName ?? job.company }));
const builds: Place[] = projects.map((project) => ({
  ...project,
  name: project.shortName ?? project.title,
}));

const listFormat = new Intl.ListFormat('en', { type: 'conjunction' });

/** Opens the matching card, since the link lands on it. */
const openCard = (id: string) => {
  const card = document.getElementById(id);
  if (card instanceof HTMLDetailsElement) card.open = true;
};

const linkedList = (places: Place[]): ReactNode[] => {
  let index = 0;
  return listFormat.formatToParts(places.map((place) => place.name)).map((part) => {
    if (part.type === 'literal') return part.value;
    const { id, name } = places[index++];
    return (
      <a key={id} href={`#${id}`} className="text-link" onClick={() => openCard(id)}>
        {name}
      </a>
    );
  });
};

const Answer = ({ skill }: { skill: Skill }) => {
  const usedAt = jobs.filter((job) => job.skills.includes(skill));
  const usedFor = builds.filter((build) => build.skills.includes(skill));

  return (
    <>
      I’ve used {skill}
      {usedAt.length > 0 && <> at {linkedList(usedAt)}</>}
      {usedAt.length > 0 && usedFor.length > 0 && ' and'}
      {usedFor.length > 0 && <> to build {linkedList(usedFor)}</>}.
    </>
  );
};

/** Hover previews a skill; clicking keeps it until it's clicked again. */
const Skills = () => {
  const [pinned, setPinned] = useState<Skill | null>(null);
  const [previewed, setPreviewed] = useState<Skill | null>(null);
  const active = previewed ?? pinned;

  const preview = (event: PointerEvent, skill: Skill | null) => {
    if (event.pointerType === 'mouse') setPreviewed(skill);
  };

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies I use in production and side projects."
      tinted
    >
      <p
        className="mb-6 min-h-[7rem] max-w-[46rem] text-xl font-medium leading-snug sm:min-h-[4.25rem] sm:text-2xl sm:leading-snug"
        aria-live="polite"
      >
        {active ? <Answer skill={active} /> : 'Pick a skill to see where I’ve used it.'}
      </p>
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <h3 className="text-lg font-semibold">Production</h3>
          <p className="text-muted">Shipped in internships and side projects</p>
          <div
            className="mt-4 flex flex-wrap gap-2"
            onPointerLeave={(event) => preview(event, null)}
          >
            {skills.map((skill) => (
              <button
                key={skill}
                type="button"
                className="skill"
                aria-pressed={pinned === skill}
                data-active={active === skill || undefined}
                onClick={() => {
                  setPinned(pinned === skill ? null : skill);
                  setPreviewed(null);
                }}
                onPointerEnter={(event) => preview(event, skill)}
              >
                {skill}
              </button>
            ))}
          </div>
          <p className="mt-4">Also {listFormat.format(otherSkills.production)}.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Also familiar with</h3>
          <p className="text-muted">Used in coursework, labs, and personal builds</p>
          <p className="mt-4">{listFormat.format(otherSkills.familiar)}.</p>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
