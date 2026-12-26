import { Link } from "react-router";
import { Card } from "../../components/ui/Card";
import type { Project } from "../../types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <h3 className="text-xl font-semibold">
        <Link to={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
      </h3>
      <p className="my-3 text-muted">{project.summary}</p>
      <p className="text-sm">{project.stack.join(", ")}</p>
    </Card>
  );
}
