import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import ProjectDetails from "@/components/ProjectDetails";
import { CompactTile } from "@/components/ProjectTiles";
import { pageMetadata, siteName, siteUrl } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  // Search results cut descriptions off near 160 characters, so add detail only when it fits.
  const full = `${project.projectDescription} ${project.blurb}`;
  return pageMetadata({
    title: project.title,
    description: full.length <= 160 ? full : project.projectDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug);
  const url = `${siteUrl}/projects/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        description: project.projectDescription,
        url,
        image: `${siteUrl}${project.imageSrc}`,
        keywords: project.technologies.join(", "),
        creator: { "@id": `${siteUrl}/#person` },
        ...(project.url ? { sameAs: project.url } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteName, item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <main id="main" className="fg fg-project">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="fg-wrap">
        <Link href="/#projects" className="fg-back">
          <svg width="8" height="14" viewBox="0 0 10 16" fill="none" aria-hidden="true">
            <path d="M8 2L2 8l6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All projects
        </Link>

        <header className="fg-project-head">
          <Image src={project.icon} alt="" width={256} height={256} sizes="128px" priority />
          <div>
            {project.badge && <span className="fg-badge">{project.badge}</span>}
            <h1>{project.title}</h1>
            <p className="fg-project-lede">{project.projectDescription}</p>
          </div>
        </header>

        <ProjectDetails project={project} />

        <section className="fg-more" aria-labelledby="more-title">
          <h2 id="more-title">More projects</h2>
          <ul className="fg-grid">
            {others.map((p) => (
              <li key={p.slug}>
                <CompactTile project={p} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
