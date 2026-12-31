import gtLogo from '../assets/images/gt-logo.svg';
import sbuLogo from '../assets/images/sbu-logo.webp';
import type { School } from '../types';

const schools: School[] = [
  {
    name: 'Georgia Institute of Technology',
    degree: 'M.S., Computer Science',
    location: 'Remote',
    dates: 'Fall 2026 – Present',
    notes: ['Specialization: Artificial Intelligence', 'GPA 4.0', 'In progress while I work full time'],
    logo: gtLogo,
    tint: '#FAF5E6',
  },
  {
    name: 'Stony Brook University',
    degree: 'B.S., Computer Science',
    location: 'Stony Brook, NY',
    dates: 'Aug 2022 – May 2026',
    notes: [
      'Magna Cum Laude, GPA 3.8',
      'Drs. Stange and Trillo Scholar',
      'Spectrum Scholar',
      'TA: System Fundamentals I (CSE 220), Foundation of Software Engineering (CSE 316)',
    ],
    logo: sbuLogo,
    tint: '#FCF0F1',
  },
];

export default schools;
