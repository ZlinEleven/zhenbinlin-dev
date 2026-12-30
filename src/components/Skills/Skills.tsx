import { Fragment } from 'react';
import skillGroups from '../../data/skills';
import { Section } from '../layout';

const Skills = () => {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-8 md:grid-cols-[13rem_1fr]">
        {skillGroups.map((group) => (
          <Fragment key={group.title}>
            <dt className="text-muted md:py-3">{group.title}</dt>
            <dd className="pb-7 text-lg leading-relaxed md:py-3 md:text-xl">
              <strong className="font-semibold">{group.shipped.join(', ')}</strong>
              {group.familiar.length > 0 && (
                <span className="text-muted">, {group.familiar.join(', ')}</span>
              )}
            </dd>
          </Fragment>
        ))}
      </dl>
      <p className="mt-6 text-muted md:pl-[15rem]">
        <strong className="font-semibold text-foreground">Bold</strong> is what I’ve shipped at work
        or in a deployed project. The rest is from coursework and personal builds.
      </p>
    </Section>
  );
};

export default Skills;
