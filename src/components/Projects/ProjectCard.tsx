import type { Project } from '../../types/project';

const ProjectCard = ({ project }: { project: Project }) => {
  const links = [
    { name: 'Visit site', href: project.liveUrl },
    { name: 'View code', href: project.githubUrl },
  ].filter((link) => link.href);

  return (
    <article className="grid gap-x-12 gap-y-6 py-12 lg:grid-cols-[2fr_3fr]">
      <div>
        <h3 className="entry-title">{project.title}</h3>
        <p className="mt-2 max-w-prose text-lg">{project.hook}</p>
        <p className="mt-4 max-w-prose text-muted">Built with {project.tech.join(', ')}</p>
        <p className="mt-5 flex gap-6">
          {links.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-link">
              {name}
              <span className="sr-only"> for {project.title}</span>
            </a>
          ))}
        </p>
      </div>
      <div>
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} home page`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="mb-6 aspect-video h-auto w-full rounded-lg border border-border object-cover object-top"
          />
        )}
        <ul className="bullets">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default ProjectCard;
