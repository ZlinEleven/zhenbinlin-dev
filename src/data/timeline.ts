import type { TimelineEntry } from '../types';
import schools from './education';
import { campusExperiences, industryExperiences } from './experiences';

/** Newest first, so the chart reads in the same order as the experience list. */
const timeline: TimelineEntry[] = [
  ...industryExperiences,
  ...schools,
  ...campusExperiences,
].sort((a, b) => b.start.localeCompare(a.start));

export default timeline;
