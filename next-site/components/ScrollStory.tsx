"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, getProject, type Project } from "@/data/projects";
import { workItems } from "@/data/work";
import { heroLead, heroSupport, resumePath, siteName } from "@/data/site";
import ProjectDetails from "@/components/ProjectDetails";
import Sheet from "@/components/Sheet";

/** Frank in the same spot at the same scale; only his arms and head move between these. */
const poses = ["librario", "together", "open"];

/** The resume pose is head to toe; scrolling past the last scene carries on down to his boots. */
const fullLength = { src: "/images/story/frank-resume-full.webp", width: 1300, height: 2040 };

/** What the downloaded file is called. */
const resumeFile = "Frank Guglielmo Resume.pdf";

const downloadResume = (
  <a className="st-sheet-download" href={resumePath} download={resumeFile} aria-label="Download resume">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v12M6.5 10 12 15.5 17.5 10M4 20.5h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span>Download</span>
  </a>
);

/** Share of the way to the next scene that is enough to change to it, so a short swipe does it. */
const TRIGGER = 0.07;

/** How far a scroll has to turn back before it counts as going the other way. */
const TURN = 0.04;

/** How long the hands stay together before they open on the apps. */
const HANDS_TOGETHER_MS = 380;

/**
 * The homepage story. One stage stays pinned behind four scenes: Frank's headshot, then
 * Frank holding Librario, every app, and his resume. Scrolling only picks the scene; the change
 * itself is a short CSS transition, so the page never rests halfway between two photos.
 */
export default function ScrollStory({ experience }: { experience: ReactNode }) {
  const story = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLAnchorElement>(null);
  const tapped = useRef<HTMLElement>(null);
  /** Kept after closing so the pop-up isn't empty while it shrinks away. */
  const [picked, setPicked] = useState<Project | null>(null);
  const [projectOpen, setProjectOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const librario = getProject("librario");

  useEffect(() => {
    const root = story.current;
    if (!root) return;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    const stops = Array.from(root.querySelectorAll<HTMLElement>(".st-stop"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const footer = document.querySelector<HTMLElement>(".fg-footer");
    const snaps = footer ? [...stops, footer] : stops;
    let current = -1;
    let forward = true;
    let furthest = 0;
    let queued = 0;
    /** The stop a swipe started from, until the page comes to rest. A swipe moves one stop at most. */
    let swipeFrom: number | null = null;
    let touching = false;
    let settling = 0;
    let opening = 0;

    const show = (next: number) => {
      if (next === current) return;
      current = next;
      root.dataset.show = String(next);
      scenes.forEach((scene, i) => scene.toggleAttribute("data-active", i === next));
      window.clearTimeout(opening);
      root.removeAttribute("data-open");
      if (next === 2) {
        opening = window.setTimeout(() => root.setAttribute("data-open", ""), reduceMotion.matches ? 0 : HANDS_TOGETHER_MS);
      }
    };

    const read = () => {
      queued = 0;
      const first = stops[0].getBoundingClientRect().top;
      const step = stops[1].getBoundingClientRect().top - first;
      const at = -first / step;
      const last = scenes.length - 1;
      if (current < 0) {
        furthest = at;
        show(Math.min(last, Math.max(0, Math.round(at))));
        root.toggleAttribute("data-past", at > last + TRIGGER);
        return;
      }
      if (forward ? at < furthest - TURN : at > furthest + TURN) {
        forward = !forward;
        furthest = at;
      } else {
        furthest = forward ? Math.max(furthest, at) : Math.min(furthest, at);
      }
      let next = forward ? Math.ceil(at - TRIGGER) : Math.floor(at + TRIGGER);
      if (swipeFrom !== null) next = Math.min(swipeFrom + 1, Math.max(swipeFrom - 1, next));
      show(Math.min(last, Math.max(0, next)));
      root.toggleAttribute("data-past", at > last + TRIGGER);

      // Once a swipe has changed the scene, that scene's stop is the only place it can come to rest.
      // Without this a slow swipe springs back and a hard one skips a scene.
      const target = Math.min(snaps.length - 1, Math.max(0, next));
      const committed = swipeFrom !== null && target !== swipeFrom;
      snaps.forEach((el, i) => el.toggleAttribute("data-passed", committed && i !== target));

      window.clearTimeout(settling);
      settling = window.setTimeout(settle, 140);
    };
    const settle = () => {
      if (touching) return;
      swipeFrom = null;
      snaps.forEach((el) => el.removeAttribute("data-passed"));
    };
    const onTouchStart = () => {
      touching = true;
      swipeFrom = null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (swipeFrom !== null || event.touches.length > 1) return;
      const first = stops[0].getBoundingClientRect().top;
      const at = -first / (stops[1].getBoundingClientRect().top - first);
      // Past the last scene there is only the footer, which counts as one more stop.
      swipeFrom = at > scenes.length - 1 + TRIGGER ? scenes.length : Math.max(0, current);
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(settling);
      settling = window.setTimeout(settle, 140);
    };
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("touchcancel", onTouchEnd);
    return () => {
      cancelAnimationFrame(queued);
      window.clearTimeout(opening);
      window.clearTimeout(settling);
      footer?.removeAttribute("data-passed");
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  // A scene that isn't showing is still in the tab order, so bring it on stage when focus arrives.
  const onFocus = useCallback((event: FocusEvent<HTMLElement>) => {
    const scene = event.currentTarget;
    if (scene.hasAttribute("data-active") || !event.target.matches(":focus-visible")) return;
    const stop = scene.querySelector(".st-stop")!;
    window.scrollTo({ top: stop.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
  }, []);

  const closeResume = useCallback(() => setResumeOpen(false), []);
  const closeProject = useCallback(() => setProjectOpen(false), []);

  /** Links to a project's page that open it in a pop-up instead, unless a new tab was asked for. */
  const projectLink = (project: Project) => ({
    href: `/projects/${project.slug}`,
    "aria-haspopup": "dialog" as const,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      tapped.current = event.currentTarget.querySelector("img") ?? event.currentTarget;
      setPicked(project);
      setProjectOpen(true);
    },
  });

  return (
    <div className="st" ref={story}>
      <div className="st-track" aria-hidden="true">
        <div className="st-stage">
          <Image className="st-bg" src="/images/story/office.jpg" alt="" fill sizes="100vh" />
          <div className="st-photo">
            <Image className="st-bg" src="/images/story/office-frank.jpg" alt="" fill sizes="(max-width: 720px) 100vh, 100vw" priority />
          </div>
          <div className="st-fig">
            {poses.map((pose) => (
              <Image key={pose} className={`st-pose st-pose-${pose}`} src={`/images/story/frank-${pose}.webp`} alt="" fill sizes="(max-width: 720px) 123vw, 70vw" loading="eager" />
            ))}
            <Image {...fullLength} alt="" className="st-pose st-pose-resume" sizes="(max-width: 720px) 123vw, 70vw" loading="eager" />
          </div>
          <div className="st-scrim" />
          {/* On phones the text sits over his legs, so he is drawn again in front once it clears. */}
          <div className="st-fig st-fig-full">
            <Image {...fullLength} alt="" sizes="(max-width: 720px) 123vw, 70vw" loading="eager" />
          </div>
        </div>
      </div>

      <section className="st-scene st-scene-hello" data-scene="0" aria-labelledby="hero-title" onFocus={onFocus}>
        <div className="st-pin">
          <div className="st-text">
            <h1 id="hero-title">Hi, I&rsquo;m Frank.</h1>
            <p>{heroLead} {heroSupport}</p>
            <div className="st-actions">
              <a className="fg-btn" href="#projects">See my projects</a>
              <a className="fg-btn fg-btn-quiet" href="#experience">Experience</a>
            </div>
          </div>
        </div>
        <span id="home" className="st-mark" />
        <i className="st-stop" />
      </section>

      {librario && (
        <section className="st-scene st-scene-librario" data-scene="1" aria-labelledby="librario-title" onFocus={onFocus}>
          <div className="st-pin">
            <div className="st-fig">
              <Link className="st-held-app" aria-label="See Librario" {...projectLink(librario)}>
                <Image src={librario.icon} alt="" width={320} height={320} sizes="200px" />
              </Link>
            </div>
            <div className="st-text">
              <h2 id="librario-title">{librario.title}</h2>
              <p>{librario.cardDescription}</p>
              <div className="st-actions">
                <Link className="fg-btn" {...projectLink(librario)}>See Librario</Link>
              </div>
            </div>
          </div>
          <span id="projects" className="st-mark" />
          <i className="st-stop" />
        </section>
      )}

      <section className="st-scene st-scene-apps" data-scene="2" aria-labelledby="apps-title" onFocus={onFocus}>
        <div className="st-pin">
          <div className="st-fig">
            <ul className="st-apps">
              {projects.map((project, i) => {
                const across = i / (projects.length - 1) - 0.5;
                return (
                  <li key={project.slug} style={{ "--x": across, "--dip": 1 - 4 * across * across } as CSSProperties}>
                    <Link aria-label={project.title} {...projectLink(project)}>
                      <Image src={project.icon} alt="" width={168} height={168} sizes="96px" />
                      <span className="st-app-name">{project.shortTitle ?? project.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="st-text st-text-apps">
            <h2 id="apps-title">Projects</h2>
            <p>Here are some of my favorite personal projects I&rsquo;ve worked on.</p>
          </div>
        </div>
        <i className="st-stop" />
      </section>

      <section className="st-scene st-scene-resume" data-scene="3" aria-labelledby="experience-title" onFocus={onFocus}>
        <div className="st-pin">
          <div className="st-fig">
            {/* Without JavaScript this is a plain link to the PDF. */}
            <a
              ref={paper}
              className="st-paper"
              href={resumePath}
              aria-label="Open my resume"
              aria-haspopup="dialog"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                setResumeOpen(true);
              }}
            >
              <span className="st-paper-name">{siteName}</span>
              {workItems.slice(0, 4).map((item) => (
                <span key={item.id} className="st-paper-job">
                  <b>{item.company}</b>
                  <i />
                  <i />
                  <i />
                </span>
              ))}
            </a>
          </div>
          <div className="st-text">
            <h2 id="experience-title">Experience</h2>
            <p>Check out my resume!</p>
            <div className="st-actions">
              <a className="fg-btn" href={resumePath} download={resumeFile}>Download my resume</a>
            </div>
          </div>
        </div>
        <span id="experience" className="st-mark" />
        <i className="st-stop" />
      </section>

      {picked && (
        <Sheet open={projectOpen} onClose={closeProject} origin={tapped} labelledBy="project-title" closeLabel="Close project">
          <header className="st-sheet-project">
            <Image src={picked.icon} alt="" width={168} height={168} sizes="84px" />
            <div>
              <h2 id="project-title">{picked.title}</h2>
              <p>{picked.projectDescription}</p>
            </div>
          </header>
          <ProjectDetails project={picked} heading="h3" />
        </Sheet>
      )}

      <Sheet open={resumeOpen} onClose={closeResume} origin={paper} labelledBy="resume-title" closeLabel="Close resume" action={downloadResume}>
        <header className="st-sheet-resume">
          <h2 id="resume-title">{siteName}</h2>
          <p>Where I&rsquo;ve worked, most recent first.</p>
        </header>
        {experience}
      </Sheet>
    </div>
  );
}
