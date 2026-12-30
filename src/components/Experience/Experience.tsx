import { useState } from 'react';
import { campusExperiences, industryExperiences } from '../../data/experiences';
import type { Skill } from '../../data/skills';
import { Section } from '../layout';
import RoleList from './RoleList';
import SkillPicker from './SkillPicker';

const allIds = [...industryExperiences, ...campusExperiences].map((entry) => entry.id);

interface ExperienceProps {
  activeSkill: Skill | null;
  onSkillChange: (skill: Skill | null) => void;
}

const Experience = ({ activeSkill, onSkillChange }: ExperienceProps) => {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());
  const allOpen = openIds.size === allIds.length;

  const setOpen = (id: string, open: boolean) =>
    setOpenIds((current) => {
      if (current.has(id) === open) return current;
      const next = new Set(current);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <Section id="experience" title="Experience">
      <RoleList
        roles={industryExperiences}
        headingLevel="h3"
        openIds={openIds}
        onToggle={setOpen}
        activeSkill={activeSkill}
      />
      <SkillPicker
        activeSkill={activeSkill}
        onSkillChange={onSkillChange}
        onPlaceClick={(id) => allIds.includes(id) && setOpen(id, true)}
      />
      <h3 className="mb-3 mt-14 font-semibold">On campus and on teams</h3>
      <RoleList
        roles={campusExperiences}
        headingLevel="h4"
        openIds={openIds}
        onToggle={setOpen}
      />
      <button
        type="button"
        className="text-link mt-5"
        onClick={() => setOpenIds(new Set(allOpen ? [] : allIds))}
      >
        {allOpen ? 'Close all roles' : 'Open all roles'}
      </button>
    </Section>
  );
};

export default Experience;
