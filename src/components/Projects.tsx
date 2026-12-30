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

const Projects = () => {
  const featured = projects.filter((project) => project.image);
  const others = projects.filter((project) => !project.image);

  return (
    <Section id="projects" title="Projects" subtitle="Featured builds with measurable impact.">
      {featured.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="grid on-navy scroll-mt-24 overflow-hidden rounded-2xl bg-navy text-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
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
              <p>{project.tech.join(', ')}</p>
              <Links project={project} />
            </div>
          </div>
          <div className="relative min-h-64 max-lg:order-first sm:min-h-96">
            <img
              src={project.image}
              alt={`${project.title} home page`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="absolute left-6 top-6 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-tl-xl object-cover object-left-top sm:left-10 sm:top-10 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)] lg:left-0 lg:w-full"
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
            <p className="mt-3 text-muted">{project.tech.join(', ')}</p>
          </Details>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
