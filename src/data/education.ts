import gtLogo from '../assets/images/gt-logo.svg';
import sbuLogo from '../assets/images/sbu-logo.webp';
import type { School } from '../types';

const schools: School[] = [
  {
    name: 'Georgia Institute of Technology',
    degree: 'M.S., Computer Science',
    location: 'Remote',
    start: '2026-08',
    notes: ['In progress while I work full time'],
    logo: gtLogo,
    tint: '#FAF5E6',
  },
  {
    name: 'Stony Brook University',
    degree: 'B.S., Computer Science',
    location: 'Stony Brook, NY',
    start: '2022-08',
    end: '2026-05',
    notes: ['Magna Cum Laude, GPA 3.8/4.0', 'Drs. Stange and Trillo Scholar', 'Spectrum Scholar'],
    logo: sbuLogo,
    tint: '#FCF0F1',
  },
];

export default schools;
