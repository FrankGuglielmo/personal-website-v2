import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

function Chevron() {
  return (
    <svg className="fg-chev" width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true">
      <path d="M2 2l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FeaturedTile({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="fg-tile fg-tile-big">
      <div className="fg-tile-text">
        {project.badge && <span className="fg-badge">{project.badge}</span>}
        <h3>{project.title}</h3>
        <p>{project.cardDescription}</p>
        <div className="fg-tech">{project.technologies.join(", ")}</div>
      </div>
      {project.phoneShot ? (
        <div className="fg-tile-art">
          <Image className="fg-phone" src={project.imageSrc} alt={project.imageAlt} width={433} height={948} sizes="250px" />
        </div>
      ) : (
        <div className="fg-tile-art fg-center">
          <Image className="fg-icon-xl" src={project.imageSrc} alt={project.imageAlt} width={460} height={460} sizes="230px" />
        </div>
      )}
    </Link>
  );
}

export function CompactTile({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="fg-tile fg-tile-sm">
      <Image src={project.icon} alt="" width={144} height={144} sizes="72px" />
      <div>
        <h3>{project.shortTitle ?? project.title}</h3>
        <p>
          {project.cardDescription}
          {project.badge ? ` ${project.badge}.` : ""}
        </p>
      </div>
      <Chevron />
    </Link>
  );
}
