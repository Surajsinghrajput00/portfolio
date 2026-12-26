import type { IconType } from "react-icons";
import { FaBrain, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs, FaPlug, FaPuzzlePiece, FaReact } from "react-icons/fa6";
import { SiExpress, SiMongodb, SiTypescript } from "react-icons/si";
import { FaDatabase } from "react-icons/fa6";
import { SiMysql } from "react-icons/si";

interface Category { name: string; skills: { name: string; icon: IconType }[] }

export const categories: Category[] = [
  { name: "Frontend", skills: [
    { name: "HTML", icon: FaHtml5 }, { name: "CSS", icon: FaCss3Alt }, { name: "JavaScript", icon: FaJs },
    { name: "TypeScript", icon: SiTypescript }, { name: "React", icon: FaReact },
  ] },
  { name: "Backend", skills: [
    { name: "Node.js", icon: FaNodeJs }, { name: "Express.js", icon: SiExpress }, { name: "REST APIs", icon: FaPlug },
  ] },
  { name: "Database", skills: [
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Oracle", icon: FaDatabase },
] },
  { name: "Other", skills: [
    { name: "Git", icon: FaGitAlt }, { name: "GitHub", icon: FaGithub },
    { name: "AI integration", icon: FaBrain }, { name: "Problem solving", icon: FaPuzzlePiece },
  ] },
];
