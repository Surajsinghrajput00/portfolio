import { Section } from "../../components/ui/Section";
import { about } from "../../data/about";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="max-w-2xl space-y-4 text-muted">
        {about.filter(Boolean).map((text) => <p key={text}>{text}</p>)}
      </div>
    </Section>
  );
}
