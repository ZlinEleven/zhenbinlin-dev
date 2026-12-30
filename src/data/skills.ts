/** Skills in the picker. Each one must be tagged on at least one role or project. */
export const skills = [
  'Python',
  'Java',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Spring Boot',
  'GraphQL',
  'AWS',
  'SageMaker',
  'Ray',
  'GCP',
  'Firebase',
  'Docker',
  'Kubernetes',
  'Jenkins',
  'MongoDB',
  'Redis',
  'Jest',
] as const;

export type Skill = (typeof skills)[number];

export const otherSkills = [
  'SQL',
  'PostgreSQL',
  'JavaScript',
  'C',
  'C++',
  'Go',
  'Kotlin',
  'Bash',
  'FastAPI',
  'AWS CDK',
];
