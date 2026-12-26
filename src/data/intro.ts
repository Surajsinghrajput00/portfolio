import type { NavItem } from "../types";

export const intro = {
  description: "I am an enthusiastic AI and Data Science student passionate about software development, problem-solving, continuous learning, and building innovative solutions to real-world challenges.",
  resumeUrl: "/resume.pdf",
  photoUrl: "/photo.jpeg"
};

export const headerLinks: NavItem[] = ["home", "about", "skills", "projects", "experience", "contact"]
  .map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1) }));
