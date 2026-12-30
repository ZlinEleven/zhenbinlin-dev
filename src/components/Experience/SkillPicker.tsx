import { useState, type PointerEvent } from 'react';
import { industryExperiences } from '../../data/experiences';
import projects from '../../data/projects';
import { otherSkills, skills, type Skill } from '../../data/skills';

const places = [
  ...industryExperiences.map(({ id, company, shortName, skills: used }) => ({
    id,
    name: shortName ?? company,
    skills: used,
  })),
  ...projects.map(({ id, title, skills: used }) => ({ id, name: title, skills: used })),
];

const listFormat = new Intl.ListFormat('en', { type: 'conjunction' });
const otherSkillsText = listFormat.format(otherSkills);

interface SkillPickerProps {
  activeSkill: Skill | null;
  onSkillChange: (skill: Skill | null) => void;
  onPlaceClick: (id: string) => void;
}

/** Hover previews a skill; clicking keeps it selected until it's clicked again. */
const SkillPicker = ({ activeSkill, onSkillChange, onPlaceClick }: SkillPickerProps) => {
  const [pinned, setPinned] = useState<Skill | null>(null);

  const toggle = (skill: Skill) => {
    const next = pinned === skill ? null : skill;
    setPinned(next);
    onSkillChange(next);
  };

  const preview = (event: PointerEvent, skill: Skill | null) => {
    if (event.pointerType === 'mouse') onSkillChange(skill ?? pinned);
  };

  const matches = activeSkill
    ? places.filter((place) => place.skills.includes(activeSkill))
    : [];
  let matchIndex = 0;

  return (
    <div className="mt-10">
      <h3 id="skills-heading" className="font-semibold">
        Skills
      </h3>
      <p className="mt-1 min-h-[3.25rem] text-muted sm:min-h-[1.625rem]" aria-live="polite">
        {activeSkill ? (
          <>
            <span className="font-medium text-navy">{activeSkill}</span>:{' '}
            {listFormat.formatToParts(matches.map((place) => place.name)).map((part, index) => {
              if (part.type === 'literal') return part.value;
              const place = matches[matchIndex++];
              return (
                <a
                  key={`${place.id}-${index}`}
                  href={`#${place.id}`}
                  className="text-link"
                  onClick={() => onPlaceClick(place.id)}
                >
                  {place.name}
                </a>
              );
            })}
          </>
        ) : (
          'Pick one to see where I’ve used it.'
        )}
      </p>
      <div
        role="group"
        aria-labelledby="skills-heading"
        className="mt-3 flex flex-wrap gap-2"
        onPointerLeave={(event) => preview(event, null)}
      >
        {skills.map((skill) => (
          <button
            key={skill}
            type="button"
            className="skill"
            aria-pressed={pinned === skill}
            data-active={activeSkill === skill || undefined}
            onClick={() => toggle(skill)}
            onPointerEnter={(event) => preview(event, skill)}
          >
            {skill}
          </button>
        ))}
      </div>
      <p className="mt-3 text-muted">I’ve also worked with {otherSkillsText}.</p>
    </div>
  );
};

export default SkillPicker;
