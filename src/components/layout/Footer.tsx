import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p className="text-muted">{profile.name}</p>
        <div className="flex gap-4">
          <a href={profile.github} aria-label="GitHub"><FaGithub size={22} /></a>
          <a href={profile.linkedin} aria-label="LinkedIn"><FaLinkedin size={22} /></a>
        </div>
      </div>
    </footer>
  );
}
