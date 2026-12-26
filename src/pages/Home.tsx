import { Section } from "../components/ui/Section";
import { education, experience, projects } from "../data/portfolio";
import { About } from "../features/about/About";
import { Contact } from "../features/contact/Contact";
import { Hero } from "../features/hero/Hero";
import { ProjectCard } from "../features/projects/ProjectCard";
import { Skills } from "../features/skills/Skills";
import type { TimelineItem } from "../types";

const timeline = (items: TimelineItem[]) =>
  items.map((i) => (
    <div key={`${i.title}-${i.period}`} className="border-b border-border py-4">
      <h3 className="font-semibold">{i.title}</h3>
      <p className="text-muted">{i.place}, {i.period}</p>
    </div>
  ));

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Section id="projects" title="Projects">
        <div className="grid gap-4 md:grid-cols-2">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </Section>
      <Section id="experience" title="Experience">{timeline(experience)}</Section>
      <Section id="education" title="Education">{timeline(education)}</Section>
      <Contact />
    </>
  );
}
