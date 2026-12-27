import Image from "next/image";
import type { Project } from "@/data/projects";

/** What a project is, how it was built and a picture of it. Shared by its page and its pop-up. */
export default function ProjectDetails({ project, heading: Heading = "h2" }: { project: Project; heading?: "h2" | "h3" }) {
  return (
    <>
      <div className="fg-project-body">
        <section className="fg-panel" aria-labelledby="how-title">
          <Heading id="how-title">How it works</Heading>
          <p>{project.blurb}</p>
          {project.url && (
            <p style={{ marginTop: 24 }}>
              <a className="fg-btn" href={project.url} target="_blank" rel="noreferrer">
                {project.urlLabel ?? "Visit the project"}
              </a>
            </p>
          )}
        </section>
        <aside className="fg-panel" aria-label="Project details">
          <dl className="fg-facts">
            <div>
              <dt>Built with</dt>
              <dd>{project.technologies.join(", ")}</dd>
            </div>
            {project.builtAt && (
              <div>
                <dt>Built at</dt>
                <dd>{project.builtAt}</dd>
              </div>
            )}
            {project.badge && (
              <div>
                <dt>Recognition</dt>
                <dd>{project.badge}</dd>
              </div>
            )}
          </dl>
        </aside>
      </div>

      {project.screens && (
        <div className="fg-shot fg-screens">
          {project.screens.map((screen) => (
            <Image key={screen.src} {...screen} alt={screen.alt} sizes="280px" />
          ))}
        </div>
      )}
      {!project.screens && project.imageSrc !== project.icon && (
        <div className={`fg-shot${project.phoneShot ? " fg-shot-phone" : ""}`}>
          {project.phoneShot ? (
            <Image src={project.imageSrc} alt={project.imageAlt} width={433} height={948} sizes="320px" />
          ) : (
            <Image src={project.imageSrc} alt={project.imageAlt} width={2880} height={1461} sizes="(min-width: 1068px) 1020px, 100vw" />
          )}
        </div>
      )}
    </>
  );
}
