import { ProjectItem } from "../interfaces/ProjectItem";
import { mdiGithub, mdiOpenInNew } from "@mdi/js";
import Icon from "@mdi/react";

type ProjectCardProps = {
    project: ProjectItem;
}

function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="column is-one-third-desktop is-half-tablet is-full-mobile">
            <article
                className="card"
                style={{ height: "100%", display: "flex", flexDirection: "column" }}
                data-aos="fade-up"
                data-aos-offset="100"
                data-aos-delay="50"
                data-aos-duration="800"
                data-aos-easing="ease-in-out"
            >
                <div className="card-image">
                    <figure className="image is-4by3">
                        <img
                            src={project.preview}
                            alt={`Aperçu du projet ${project.title}`}
                            loading="lazy"
                        />
                    </figure>
                </div>

                <div className="card-content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ marginBottom: "0.75rem" }}>
                        <p className="title is-5">{project.title}</p>
                        <p className="subtitle is-6">{project.subtitle}</p>
                    </div>

                    <div style={{ marginBottom: "0.75rem", display: "flex", flexWrap: "wrap" }}>
                        {project.stack.map((tech) => (
                            <span key={tech} className="pxl-badge">{tech}</span>
                        ))}
                    </div>

                    <p style={{ flex: 1, fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1rem" }}>
                        {project.description}
                    </p>

                    <div className="is-flex" style={{ gap: "0.5rem", marginTop: "auto" }}>
                        {project.githubLink && (
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button pxl-btn is-small"
                                aria-label={`Code source de ${project.title}`}
                                style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.65rem" }}
                            >
                                <Icon path={mdiGithub} size={0.65} />
                                Source
                            </a>
                        )}
                        {project.liveLink && (
                            <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button pxl-btn is-small"
                                aria-label={`Demo live de ${project.title}`}
                                style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.65rem" }}
                            >
                                <Icon path={mdiOpenInNew} size={0.65} />
                                Demo
                            </a>
                        )}
                    </div>
                </div>
            </article>
        </div>
    )
}

export default ProjectCard;