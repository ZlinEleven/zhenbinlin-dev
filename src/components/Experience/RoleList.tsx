import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { formatRange } from '../../lib/dates';
import type { Skill } from '../../data/skills';
import type { Experience } from '../../types';

interface Glide {
  top: number;
  height: number;
  visible: boolean;
  /** False on the first row entered, so the highlight fades in rather than sliding from elsewhere. */
  sliding: boolean;
}

const hidden: Glide = { top: 0, height: 0, visible: false, sliding: false };

interface RoleListProps {
  roles: Experience[];
  headingLevel: 'h3' | 'h4';
  openIds: ReadonlySet<string>;
  onToggle: (id: string, open: boolean) => void;
  activeSkill?: Skill | null;
}

const RoleList = ({ roles, headingLevel: Heading, openIds, onToggle, activeSkill }: RoleListProps) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [glide, setGlide] = useState(hidden);

  const moveGlide = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const summary = (event.target as Element).closest('summary');
    if (!summary || !listRef.current) {
      setGlide((current) => ({ ...current, visible: false }));
      return;
    }
    const top = summary.getBoundingClientRect().top - listRef.current.getBoundingClientRect().top;
    setGlide((current) => ({
      top,
      height: summary.offsetHeight,
      visible: true,
      sliding: current.visible,
    }));
  };

  return (
    <div
      ref={listRef}
      className="role-list"
      onPointerOver={moveGlide}
      onPointerLeave={() => setGlide((current) => ({ ...current, visible: false }))}
    >
      <div
        className="role-glide"
        aria-hidden="true"
        data-visible={glide.visible || undefined}
        data-sliding={glide.sliding || undefined}
        style={
          { transform: `translateY(${glide.top}px)`, height: glide.height } satisfies CSSProperties
        }
      />
      {roles.map((entry) => (
        <details
          key={entry.id}
          id={entry.id}
          className="role"
          open={openIds.has(entry.id)}
          onToggle={(event) => onToggle(entry.id, event.currentTarget.open)}
          data-match={activeSkill ? entry.skills.includes(activeSkill) : undefined}
        >
          <summary>
            <Heading className="role-company">{entry.company}</Heading>
            <div className="role-main">
              <p>{entry.role}</p>
              <p className="text-muted">{entry.summary}</p>
            </div>
            <p className="role-dates">{formatRange(entry.start, entry.end)}</p>
          </summary>
          <div className="role-body">
            {entry.location && <p className="text-muted">{entry.location}</p>}
            <ul className="bullets">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </div>
  );
};

export default RoleList;
