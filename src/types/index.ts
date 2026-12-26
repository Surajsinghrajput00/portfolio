export interface NavItem { label: string; id: string }
export interface SkillGroup { name: string; skills: string[] }
export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}
export interface TimelineItem { title: string; place: string; period: string; details?: string }
