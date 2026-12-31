import projects from '../data/projects';
import type { Project } from '../types';
import { Section } from './layout';
import { Details } from './ui';

const Links = ({ project }: { project: Project }) => {
  const links = [
    { name: 'Live site', href: project.liveUrl },
    { name: 'GitHub', href: project.githubUrl },
  ].filter((link) => link.href);

  return (
    <p className="flex gap-6">
      {links.map(({ name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-link">
          {name}
          <span className="sr-only"> for {project.title}</span>
        </a>
      ))}
    </p>
  );
};

const Tech = ({ items }: { items: string[] }) => {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
};

const Projects = () => {
  const featured = projects.filter((project) => project.image);
  const others = projects.filter((project) => !project.image);

  return (
    <Section id="projects" title="Projects" subtitle="Featured builds with measurable impact.">
      {featured.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="grid on-navy scroll-mt-24 overflow-hidden rounded-2xl bg-navy text-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
        >
          <div className="flex flex-col gap-5 p-6 sm:p-10">
            <div>
              <h3 className="text-3xl font-bold">{project.title}</h3>
              <p className="mt-1 text-lg">{project.summary}</p>
            </div>
            <ul className="list-disc space-y-2 pl-5 marker:text-white/60">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="space-y-4">
              <Tech items={project.tech} />
              <Links project={project} />
            </div>
          </div>
          <div className="flex items-center p-6 pb-0 max-lg:order-first sm:p-10 sm:pb-0 lg:py-10 lg:pl-0">
            <img
              src={project.image}
              alt={`${project.title} home page`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </article>
      ))}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {others.map((project) => (
          <Details
            key={project.id}
            id={project.id}
            bullets={project.bullets}
            footer={<Links project={project} />}
          >
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-1 font-medium">{project.summary}</p>
            <div className="mt-4">
              <Tech items={project.tech} />
            </div>
          </Details>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
