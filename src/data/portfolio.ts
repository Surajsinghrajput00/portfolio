import type { NavItem, Project, SkillGroup, TimelineItem } from "../types";

export const profile = {
  name: "SURAJ KUMAR SINGH",
  role: "B-TECH STUDENT",
  headline: "I build full-stack web apps and help others learn to build them.",
  about: "Hello my name is suraj. I am from bihar and i belongs from an Indian army background. Currently pursing my Btech degree in Artificial Intelligence and Data Science from parul university vadodra gujarat.",
  email: "surajsingh59978@gmail.com",
  github: "https://github.com/Surajsinghrajput00",
  linkedin: "https://www.linkedin.com/in/suraj-kumar-singh-bb7408357/",
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", skills: ["React", "TypeScript"] },
  { name: "Backend", skills: ["Node.js", "Express.js"] },
  { name: "Database", skills: ["MongoDB"] },
];

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    summary: "A responsive dark-themed website that presents my skills, projects and experience.",
    role: "Solo project, built with AI assistance",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
];

export const experience: TimelineItem[] = [
  { title: "B-Tech Student", place: "Parul University", period: "2024-2028" },
];

export const education: TimelineItem[] = [
  { title: "B-Tech Student", place: "Parul University", period: "2028" },
];