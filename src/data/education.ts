import gtLogo from '../assets/images/gt-logo.svg';
import sbuLogo from '../assets/images/sbu-logo.webp';
import type { School } from '../types';

const schools: School[] = [
  {
    id: 'georgia-tech',
    kind: 'degree',
    start: '2026-08',
    chartLabel: 'Georgia Tech',
    chartDetail: 'MS computer science',
    name: 'Georgia Institute of Technology',
    degree: 'M.S. in Computer Science',
    location: 'Remote',
    logo: gtLogo,
    notes: ['In progress alongside full-time work at Capital One'],
  },
  {
    id: 'stony-brook',
    kind: 'degree',
    start: '2022-08',
    end: '2026-05',
    chartLabel: 'Stony Brook',
    chartDetail: 'BS computer science',
    name: 'Stony Brook University',
    degree: 'B.S. in Computer Science',
    location: 'Stony Brook, NY',
    logo: sbuLogo,
    notes: [
      'Magna Cum Laude, GPA 3.8/4.0',
      'Drs. Stange and Trillo Scholar',
      'Spectrum Scholar',
    ],
  },
];

export default schools;
