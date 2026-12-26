import { Card } from "../../components/ui/Card";
import { Section } from "../../components/ui/Section";
import { categories } from "../../data/skills";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Card key={category.name}>
            <h3 className="mb-4 text-xl font-semibold">{category.name}</h3>
            <ul className="space-y-3">
              {category.skills.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 text-muted">
                  <Icon aria-hidden className="text-accent" size={20} />{name}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
