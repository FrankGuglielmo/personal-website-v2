import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { CompactTile, FeaturedTile } from "@/components/ProjectTiles";
import ExperienceList from "@/components/ExperienceList";
import SiteJsonLd from "@/components/SiteJsonLd";
import { heroLead, heroSupport, pageMetadata, portraitPath, resumePath, siteDescription, siteName } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: siteName,
  description: siteDescription,
  path: "/",
});

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <main id="main" className="fg">
      <SiteJsonLd />

      <section id="home" className="fg-hero" aria-labelledby="hero-title">
        <div className="fg-wrap">
          <div className="fg-avatar">
            <Image src={portraitPath} alt="Frank Guglielmo" width={800} height={800} sizes="112px" priority />
          </div>
          <h1 id="hero-title">Hi, I&rsquo;m Frank.</h1>
          <p className="fg-lede">
            {heroLead} {heroSupport}
          </p>
          <div className="fg-cta">
            <a className="fg-btn" href="#projects">See my projects</a>
            <a className="fg-btn fg-btn-quiet" href={resumePath} target="_blank" rel="noreferrer">Download resume</a>
          </div>
        </div>
        <div className="fg-stage">
          <ul className="fg-dock fg-glass" aria-label="Projects">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link className="fg-app" href={`/projects/${project.slug}`}>
                  <Image src={project.icon} alt="" width={168} height={168} sizes="84px" />
                  {project.shortTitle ?? project.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className="fg-block" aria-labelledby="projects-title">
        <div className="fg-wrap">
          <h2 id="projects-title">Projects</h2>
          <p className="fg-sub">Apps and systems I&rsquo;ve designed, built and shipped.</p>
          <ul className="fg-grid">
            {featured.map((project) => (
              <li key={project.slug}>
                <FeaturedTile project={project} />
              </li>
            ))}
            {others.map((project) => (
              <li key={project.slug}>
                <CompactTile project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience" className="fg-block" aria-labelledby="experience-title">
        <div className="fg-wrap">
          <h2 id="experience-title">Experience</h2>
          <p className="fg-sub">Where I&rsquo;ve worked, most recent first.</p>
          <ExperienceList />
        </div>
      </section>
    </main>
  );
}
