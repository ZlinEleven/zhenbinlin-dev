export interface SkillGroup {
  title: string;
  /** Used at work or in a deployed project. */
  shipped: string[];
  /** Used in coursework, labs, and personal builds. */
  familiar: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    shipped: ['Python', 'Java', 'TypeScript', 'SQL'],
    familiar: ['JavaScript', 'C', 'C++', 'Bash', 'Kotlin', 'Golang'],
  },
  {
    title: 'Frameworks and databases',
    shipped: [
      'Spring Boot',
      'Node.js',
      'React',
      'Next.js',
      'GraphQL',
      'Ray',
      'PostgreSQL',
      'MongoDB',
      'Redis',
    ],
    familiar: ['FastAPI'],
  },
  {
    title: 'Infrastructure and tools',
    shipped: [
      'AWS',
      'SageMaker',
      'GCP',
      'Firebase',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Jest',
      'JUnit',
      'Git',
    ],
    familiar: ['AWS CDK'],
  },
];

export default skillGroups;
