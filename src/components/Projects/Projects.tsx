import projects from '../../data/projects';
import { Section } from '../layout';
import ProjectCard from './ProjectCard';

const Projects = () => {
  return (
    <Section id="projects" title="Projects" className="bg-background">
      <div className="entry-list -mt-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
