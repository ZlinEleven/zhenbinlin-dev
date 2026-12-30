import projects from '../data/projects';
import type { Skill } from '../data/skills';
import { Section } from './layout';

const Projects = ({ activeSkill }: { activeSkill: Skill | null }) => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {projects.map((project) => {
          const links = [
            { name: 'Visit site', href: project.liveUrl },
            { name: 'View code', href: project.githubUrl },
          ].filter((link) => link.href);

          return (
            <article
              key={project.id}
              id={project.id}
              className={`project ${project.image ? 'grid gap-x-10 gap-y-5 md:col-span-2 md:grid-cols-2' : ''}`}
              data-match={activeSkill ? project.skills.includes(activeSkill) : undefined}
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={`${project.title} home page`}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-line"
                />
              )}
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="mt-1 text-lg">{project.summary}</p>
                <ul className="bullets mt-4">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="mt-4 max-w-prose text-muted">Built with {project.tech.join(', ')}</p>
                <p className="mt-4 flex gap-6">
                  {links.map(({ name, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {name}
                      <span className="sr-only"> for {project.title}</span>
                    </a>
                  ))}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
};

export default Projects;
