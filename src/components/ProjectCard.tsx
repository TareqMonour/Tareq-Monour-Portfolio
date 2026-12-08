import { ArrowUpRight, Award, CodeXml } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { ProjectPreview } from "@/components/ProjectPreview";
import { projectStatusLabels } from "@/data/portfolio";
import type { Project } from "@/types";

export function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const { liveUrl, githubUrl } = project;
  const live = liveUrl?.trim();
  const code = githubUrl?.trim();
  const image = project.image?.trim();
  const metadata = [project.category, project.year, project.status && projectStatusLabels[project.status]].filter(Boolean).join(" · ");

  return (
    <article
      className="project-card"
      id={`project-${project.slug ?? project.id}`}
      data-featured={project.featured ? "" : undefined}
    >
      {image && (
        <ProjectPreview
          title={project.title}
          category={project.category}
          src={image}
          alt={project.imageAlt}
          featured={Boolean(project.featured)}
          hasLivePreview={Boolean(live)}
        />
      )}
      <div className="project-content">
        <span className="project-type"><CodeXml size={17} aria-hidden="true" /> {metadata}</span>
        <h3>{project.title}</h3>
        {project.achievement && <div className="project-highlight"><Award size={15} aria-hidden="true" /> {project.achievement}</div>}
        <p>{project.description}</p>
        {project.tech.length > 0 && <ul className="tag-row">{project.tech.map((item) => <li key={item}>{item}</li>)}</ul>}
        {(live || code) && (
          <div className="project-actions">
            {live && <a className="card-link" href={live} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {code && <a className="card-link" href={code} target="_blank" rel="noreferrer"><SiGithub size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        )}
      </div>
    </article>
  );
}
