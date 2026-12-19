"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resumePath } from "@/data/site";

type SectionId = "home" | "projects" | "experience";

const sections: { id: SectionId; label: string; href: string; icon: string }[] = [
  { id: "home", label: "Home", href: "/", icon: "M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3z" },
  { id: "projects", label: "Projects", href: "/#projects", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { id: "experience", label: "Experience", href: "/#experience", icon: "M9 4h6a1 1 0 011 1v2h4v12H4V7h4V5a1 1 0 011-1zm1 3h4V6h-4z" },
];

/** Routes that run their own full-screen interface and hide the site navigation. */
const chromelessRoutes = ["/codenames", "/impostor", "/taboo"];

function ThemeButton() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.classList.toggle("light", !next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button type="button" className="fg-mode" onClick={toggle} aria-pressed={isDark} aria-label="Dark appearance">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 010 18z" fill="currentColor" />
      </svg>
    </button>
  );
}

export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const [homeSection, setHomeSection] = useState<SectionId>("home");

  useEffect(() => {
    if (!isHome) return;
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    // The section crossing a band just above the middle of the viewport is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setHomeSection(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  if (chromelessRoutes.some((route) => pathname.startsWith(route))) return null;

  const current: SectionId | null = isHome ? homeSection : pathname.startsWith("/projects") ? "projects" : null;

  return (
    <>
      <nav className="fg-nav fg-glass" aria-label="Primary">
        {sections.map((s) => (
          <Link key={s.id} href={s.href} aria-current={current === s.id ? "true" : undefined}>
            {s.label}
          </Link>
        ))}
        <a href={resumePath} target="_blank" rel="noreferrer">
          Resume
        </a>
        <span className="fg-nav-sep" aria-hidden="true" />
        <ThemeButton />
      </nav>

      <div className="fg-tabbar-wrap">
        <nav className="fg-tabbar fg-glass" aria-label="Primary">
          {sections.map((s) => (
            <Link key={s.id} href={s.href} aria-current={current === s.id ? "true" : undefined}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={s.icon} />
              </svg>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="fg-glass" style={{ borderRadius: "50%" }}>
          <ThemeButton />
        </div>
      </div>
    </>
  );
}
