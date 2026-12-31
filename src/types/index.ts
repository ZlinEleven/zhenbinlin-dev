import type { LucideIcon } from 'lucide-react';
import type { Skill } from '../data/skills';

/** 'YYYY-MM' */
export type YearMonth = `${number}-${number}`;

export interface Experience {
  id: string;
  /** Marks the role on the timeline. Pick one that says what the work was. */
  icon: LucideIcon;
  company: string;
  /** How the skills sentence refers to this, if not by its plain name: "I’ve used AWS at …" */
  shortName?: string;
  role: string;
  location?: string;
  start: YearMonth;
  /** Leave out for a current role. */
  end?: YearMonth;
  /** What the role was about, starting with a verb: "Building" for a current role, "Built" for a past one. Results belong in the bullets. */
  summary: string;
  bullets: string[];
  /** Shows the bullets without a click. */
  open?: boolean;
  /** Only skills this role really used. */
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  /** Completes "I’ve used React to build …" when the title alone doesn’t read well. */
  shortName?: string;
  summary: string;
  bullets: string[];
  tech: string[];
  skills: Skill[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface School {
  name: string;
  degree: string;
  location: string;
  /** Shown as written, since the resume gives a term for one school and months for the other. */
  dates: string;
  notes: string[];
  logo: string;
  /** Background in the school's own colour. */
  tint: string;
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
