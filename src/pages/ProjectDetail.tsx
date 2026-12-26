import { useParams } from "react-router";
import { projects } from "../data/portfolio";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;
  return (
    <article className="py-16">
      <h1 className="text-4xl font-semibold">{project.title}</h1>
      <p className="my-4 text-muted">{project.summary}</p>
      <p>Role: {project.role}</p>
    </article>
  );
}
