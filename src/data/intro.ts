import type { NavItem } from "../types";

export const intro = {
  description: "I build web applications with MongoDB, Express.js, React and Node.js, and I am a btech student.",
  resumeUrl: "/resume.pdf",
  photoUrl: "/photo.jpeg"
};

export const headerLinks: NavItem[] = ["home", "about", "skills", "projects", "experience", "contact"]
  .map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1) }));
