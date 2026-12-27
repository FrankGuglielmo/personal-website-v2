"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, getProject } from "@/data/projects";
import { workItems } from "@/data/work";
import { heroLead, heroSupport, resumePath, siteName } from "@/data/site";
import ResumeSheet from "@/components/ResumeSheet";

/** Frames of the hands opening, from fingertips together to palms out. */
const handFrames = Array.from({ length: 7 }, (_, i) => `/images/story/hands-${i}.webp`);

/** How far through each scene to land when keyboard focus jumps to it. */
const settlePoints = [0, 0.45, 0.72, 0.6];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** 0 before `from`, 1 after `to`, eased in between. */
const ramp = (p: number, from: number, to: number) => {
  const t = clamp((p - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/**
 * The homepage story. One stage stays pinned behind four scenes; scrolling moves
 * between Frank's photo and his character holding Librario, every app, and a resume.
 */
export default function ScrollStory({ experience }: { experience: ReactNode }) {
  const story = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLAnchorElement>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const librario = getProject("librario");

  useEffect(() => {
    const root = story.current;
    if (!root) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    const frames = Array.from(root.querySelectorAll<HTMLElement>("[data-frame]"));
    let queued = 0;

    const draw = () => {
      queued = 0;
      const top = root.getBoundingClientRect().top;
      const view = scenes[0].firstElementChild!.clientHeight;
      // Progress through each scene: 0 as it pins, 1 as the next one takes over.
      const p = scenes.map((s) => (-top - s.offsetTop) / Math.max(1, s.offsetHeight - view));
      const set = (name: string, value: number) => root.style.setProperty(name, value.toFixed(4));

      // Frank's photo leaves the window before his character steps in, so the two faces never blend.
      const toLibrario = ramp(p[0], 0.62, 0.86);
      const toHands = ramp(p[1], 0.86, 1);
      const toResume = ramp(p[2], 0.9, 1);
      set("--photo", 1 - ramp(p[0], 0.42, 0.7));
      set("--fig-librario", toLibrario * (1 - toHands));
      set("--fig-hands", toHands * (1 - toResume));
      set("--fig-resume", toResume);

      const open = reduceMotion.matches ? 1 : clamp((p[2] - 0.1) / 0.38);
      const frame = Math.round(open * (frames.length - 1));
      frames.forEach((f, i) => (f.style.visibility = i === frame ? "visible" : "hidden"));
      set("--spread", reduceMotion.matches ? 1 : ramp(open, 0.15, 1));

      const shown = [
        1 - ramp(p[0], 0.35, 0.7),
        ramp(p[1], 0, 0.14) * (1 - ramp(p[1], 0.8, 0.94)),
        ramp(p[2], 0, 0.08) * (1 - ramp(p[2], 0.86, 0.96)),
        ramp(p[3], 0, 0.2),
      ];
      scenes.forEach((s, i) => {
        s.style.setProperty("--shown", shown[i].toFixed(4));
        s.toggleAttribute("data-active", shown[i] > 0.5);
      });
    };
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduceMotion.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduceMotion.removeEventListener("change", queue);
    };
  }, []);

  // A scene that isn't showing is still in the tab order, so bring it on stage when focus arrives.
  const onFocus = useCallback((event: FocusEvent<HTMLElement>) => {
    const scene = event.currentTarget;
    if (scene.hasAttribute("data-active") || !event.target.matches(":focus-visible")) return;
    const view = scene.firstElementChild!.clientHeight;
    const settle = settlePoints[Number(scene.dataset.scene)];
    const top = scene.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + settle * (scene.offsetHeight - view), behavior: "instant" });
  }, []);

  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <div className="st" ref={story}>
      <div className="st-track" aria-hidden="true">
        <div className="st-stage">
          <Image className="st-bg" src="/images/story/office.jpg" alt="" fill sizes="100vh" />
          <div className="st-photo">
            <Image className="st-bg" src="/images/story/office-frank.jpg" alt="" fill sizes="(max-width: 720px) 100vh, 100vw" priority />
          </div>
          <div className="st-fig st-fig-librario">
            <Image src="/images/story/librario.webp" alt="" fill sizes="(max-width: 720px) 113vw, 60vw" loading="eager" />
          </div>
          <div className="st-fig st-fig-hands">
            {handFrames.map((src, i) => (
              <Image key={src} data-frame={i} src={src} alt="" fill sizes="(max-width: 720px) 103vw, 50vw" loading="eager" style={{ visibility: i ? "hidden" : "visible" }} />
            ))}
          </div>
          <div className="st-fig st-fig-resume">
            <Image src="/images/story/resume.webp" alt="" fill sizes="(max-width: 720px) 113vw, 60vw" loading="eager" />
          </div>
          <div className="st-scrim" />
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
      </section>

      {librario && (
        <section className="st-scene st-scene-librario" data-scene="1" aria-labelledby="librario-title" onFocus={onFocus}>
          <div className="st-pin">
            <div className="st-fig st-fig-librario">
              <Link className="st-held-app" href="/projects/librario" aria-label="See Librario">
                <Image src={librario.icon} alt="" width={320} height={320} sizes="200px" />
              </Link>
            </div>
            <div className="st-text">
              <h2 id="librario-title">{librario.title}</h2>
              <p>{librario.cardDescription}</p>
              <div className="st-actions">
                <Link className="fg-btn" href="/projects/librario">See Librario</Link>
              </div>
            </div>
          </div>
          <span id="projects" className="st-mark" />
        </section>
      )}

      <section className="st-scene st-scene-apps" data-scene="2" aria-labelledby="apps-title" onFocus={onFocus}>
        <div className="st-pin">
          <div className="st-fig st-fig-hands">
            <ul className="st-apps">
              {projects.map((project, i) => {
                const across = i / (projects.length - 1) - 0.5;
                return (
                  <li key={project.slug} style={{ "--x": across, "--dip": 1 - 4 * across * across } as CSSProperties}>
                    <button
                      type="button"
                      aria-pressed={picked === project.slug}
                      aria-label={project.title}
                      onClick={() => setPicked((now) => (now === project.slug ? null : project.slug))}
                    >
                      <Image src={project.icon} alt="" width={168} height={168} sizes="96px" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="st-text st-text-apps">
            <h2 id="apps-title">Everything I&rsquo;ve built</h2>
            <div aria-live="polite">
              <p hidden={picked !== null}>Pick one up to see what it does.</p>
              {projects.map((project) => (
                <div key={project.slug} className="st-picked" hidden={picked !== project.slug}>
                  <p>
                    <strong>{project.title}</strong> {project.cardDescription}
                  </p>
                  <Link className="fg-btn" href={`/projects/${project.slug}`}>See {project.shortTitle ?? project.title}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="st-scene st-scene-resume" data-scene="3" aria-labelledby="experience-title" onFocus={onFocus}>
        <div className="st-pin">
          <div className="st-fig st-fig-resume">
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
                </span>
              ))}
            </a>
          </div>
          <div className="st-text">
            <h2 id="experience-title">Experience</h2>
            <p>Take my resume. It opens up into everywhere I&rsquo;ve worked.</p>
            <div className="st-actions">
              <button type="button" className="fg-btn" aria-haspopup="dialog" onClick={() => setResumeOpen(true)}>Open my resume</button>
            </div>
          </div>
        </div>
        <span id="experience" className="st-mark" />
      </section>

      <ResumeSheet open={resumeOpen} onClose={closeResume} origin={paper}>
        {experience}
      </ResumeSheet>
    </div>
  );
}
