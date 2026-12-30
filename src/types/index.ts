/** 'YYYY-MM'. Ranges are inclusive, so an end of '2026-08' runs through August. */
export type YearMonth = `${number}-${number}`;

export type RoleKind = 'industry' | 'degree' | 'campus';

/** One bar on the career timeline, and the anchor it links to further down the page. */
export interface TimelineEntry {
  id: string;
  kind: RoleKind;
  start: YearMonth;
  /** Leave out for anything still in progress. */
  end?: YearMonth;
  chartLabel: string;
  chartDetail: string;
}

export interface Experience extends TimelineEntry {
  company: string;
  role: string;
  location?: string;
  bullets: string[];
}

export interface School extends TimelineEntry {
  name: string;
  degree: string;
  location: string;
  logo: string;
  notes: string[];
}

export interface Course {
  title: string;
  courseNum?: string;
  grade?: string;
  desc?: string;
}

export type CoursesBySemester = Record<string, Course[]>;

export interface LifeCarouselSlide {
  src: string[];
  alt: string;
  caption: string;
  description: string;
}
