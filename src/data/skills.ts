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
  'Terraform',
  'Jenkins',
  'MongoDB',
  'Redis',
] as const;

export type Skill = (typeof skills)[number];

/** Listed without a "where I've used it" answer. */
export const otherSkills = {
  production: ['SQL', 'PostgreSQL', 'Snowflake', 'AWS CDK', 'OpenTelemetry', 'Git'],
  familiar: ['JavaScript', 'C', 'C++', 'Bash', 'Kotlin', 'Golang', 'FastAPI', 'Jest'],
};
