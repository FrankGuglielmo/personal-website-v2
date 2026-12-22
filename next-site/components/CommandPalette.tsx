"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { workItems } from "@/data/work";
import { funLines } from "@/data/facts";
import { blogPosts } from "@/data/blog";
import { resumePath, socialProfiles } from "@/data/site";
import { toggleTheme, useIsDark } from "@/lib/theme";

/** Fire this on `window` to open the spotlight from anywhere. */
export const OPEN_PALETTE_EVENT = "fg:open-palette";

const SEEN_KEY = "fg-spotlight-seen";

type Item = {
  id: string;
  title: string;
  subtitle?: string;
  /** Short label on the right that says what the row is. */
  kind: string;
  image?: string;
  glyph?: string;
  keywords?: string;
  href?: string;
  external?: boolean;
  /** Runs in place of navigation. Return true to keep the spotlight open. */
  run?: () => boolean | void;
};

const glyphs = {
  role: "M9 4h6a1 1 0 011 1v2h4v12H4V7h4V5a1 1 0 011-1zm1 3h4V6h-4z",
  spark: "M12 2l2.2 6.3L20 10l-5.8 1.7L12 18l-2.2-6.3L4 10l5.8-1.7zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z",
  home: "M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  doc: "M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zm1 7V4.5L19.5 10zM8 13h8v2H8zm0 4h8v2H8z",
  link: "M14 4h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14zM5 6h6v2H6v10h10v-5h2v6a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z",
  moon: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 2v14a7 7 0 010-14z",
  pen: "M16.9 3.6a2 2 0 012.8 0l.7.7a2 2 0 010 2.8L9 18.5 4 20l1.5-5zM14.5 6l3.5 3.5",
};

function randomIndex(length: number, not: number): number {
  if (length < 2) return 0;
  let next = not;
  while (next === not) next = Math.floor(Math.random() * length);
  return next;
}

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const isDark = useIsDark();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  const show = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setLineIndex((current) => randomIndex(funLines.length, current));
    dialog.showModal();
    setOpen(true);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }, []);

  const hide = useCallback(() => dialogRef.current?.close(), []);

  // Command K (Control K elsewhere) and the nav's search button both open it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.altKey) {
        event.preventDefault();
        if (dialogRef.current?.open) hide();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, [show, hide]);

  // Greet a visitor once per browser session, on the home page, where there is a keyboard.
  useEffect(() => {
    if (pathname !== "/") return;
    let seen = true;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen || !window.matchMedia("(min-width: 721px) and (hover: hover)").matches) return;
    const id = window.setTimeout(show, 700);
    return () => window.clearTimeout(id);
  }, [pathname, show]);

  const line = funLines[lineIndex] ?? funLines[0];

  const { suggested, everything } = useMemo(() => {
    const job = workItems[0];
    const role = job?.roles[0];
    const latest = projects.find((p) => p.latest) ?? projects[0];
    const [github, handshake, linkedin] = socialProfiles;

    const roleItem: Item = {
      id: "role",
      title: role ? `${role.title} at ${job.company}` : "Experience",
      subtitle: role ? `Current role, since ${role.startDate.trim()}` : undefined,
      kind: "Experience",
      image: job?.imageSrc,
      glyph: glyphs.role,
      keywords: "work job experience current role",
      href: "/#experience",
    };
    const latestItem: Item = {
      id: "latest",
      title: latest.title,
      subtitle: `Latest project. ${latest.cardDescription}`,
      kind: "Project",
      image: latest.icon,
      keywords: `latest recent new ${latest.technologies.join(" ")}`,
      href: `/projects/${latest.slug}`,
    };
    const funItem: Item = {
      id: "fun",
      title: line.text,
      subtitle: `${line.kind}. Choose this for another.`,
      kind: "Shuffle",
      glyph: glyphs.spark,
      keywords: "fun fact affirmation random surprise something",
      run: () => {
        setLineIndex((current) => randomIndex(funLines.length, current));
        return true;
      },
    };

    const missions: Item[] = [
      { id: "missions", title: "Missions", subtitle: "All interactive missions", kind: "Catalog", glyph: glyphs.grid, keywords: "handshake-mission handshake missions demos prototypes", href: "/handshake-mission" },
      { id: "paradiso-fellow", title: "Paradiso · Fellow studio", subtitle: "your year, wrapped", kind: "Mission", glyph: glyphs.spark, keywords: "your year wrapped paradiso fellow agent photo recap wrapped", href: "/handshake-mission/paradiso/fellow" },
      { id: "paradiso-operator", title: "Paradiso · Operator", subtitle: "your year, wrapped · Setup and review", kind: "Mission", glyph: glyphs.role, keywords: "paradiso operator your year wrapped review quality settings", href: "/handshake-mission/paradiso/operator" },
      { id: "share-inbox", title: "Share to Inbox", subtitle: "Share a post from the feed", kind: "Mission", glyph: glyphs.link, keywords: "inbox messaging feed", href: "/handshake-mission/share-to-inbox" },
    ];
    const rest: Item[] = [
      ...missions,
      ...projects
        .filter((p) => p.slug !== latest.slug)
        .map<Item>((p) => ({
          id: `project-${p.slug}`,
          title: p.title,
          subtitle: p.cardDescription,
          kind: "Project",
          image: p.icon,
          keywords: p.technologies.join(" "),
          href: `/projects/${p.slug}`,
        })),
      // The blog has no link anywhere else on the site: searching here is the way in.
      { id: "blog", title: "Blog", subtitle: "Writing you can only reach from here", kind: "Hidden", glyph: glyphs.pen, keywords: "writing posts articles essays notes", href: "/blog" },
      ...blogPosts.map<Item>((post) => ({
        id: `post-${post.slug}`,
        title: post.title,
        subtitle: `${post.date}. ${post.readLength}`,
        kind: "Post",
        glyph: glyphs.pen,
        keywords: `blog writing post article ${post.summary}`,
        href: `/blog/${post.slug}`,
      })),
      { id: "go-home", title: "Home", kind: "Section", glyph: glyphs.home, href: "/" },
      { id: "go-projects", title: "Projects", kind: "Section", glyph: glyphs.grid, href: "/#projects" },
      { id: "resume", title: "Resume", subtitle: "Opens the PDF", kind: "Document", glyph: glyphs.doc, keywords: "cv pdf download", href: resumePath, external: true },
      { id: "github", title: "GitHub", kind: "Link", glyph: glyphs.link, keywords: "code source", href: github, external: true },
      { id: "linkedin", title: "LinkedIn", kind: "Link", glyph: glyphs.link, keywords: "contact", href: linkedin, external: true },
      { id: "handshake", title: "Handshake profile", kind: "Link", glyph: glyphs.link, keywords: "contact", href: handshake, external: true },
      {
        id: "appearance",
        title: isDark ? "Switch to light appearance" : "Switch to dark appearance",
        kind: "Setting",
        glyph: glyphs.moon,
        keywords: "theme dark light mode appearance",
        run: () => {
          toggleTheme(null);
        },
      },
    ];

    return { suggested: [roleItem, latestItem, missions[0], funItem], everything: [roleItem, latestItem, ...rest, funItem] };
  }, [line, isDark]);

  const term = query.trim().toLowerCase();
  const results = term
    ? everything.filter((item) => `${item.title} ${item.subtitle ?? ""} ${item.kind} ${item.keywords ?? ""}`.toLowerCase().includes(term))
    : suggested;
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));
  const activeItem = results[activeIndex];

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, term]);

  const choose = (item: Item | undefined) => {
    if (!item) return;
    if (item.run) {
      if (item.run() === true) return;
      hide();
      return;
    }
    hide();
    if (!item.href) return;
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else if (item.href.startsWith("/handshake-mission/")) window.location.assign(item.href);
    else router.push(item.href);
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(results.length ? (activeIndex + 1) % results.length : 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(results.length ? (activeIndex - 1 + results.length) % results.length : 0);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(results.length - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(activeItem);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="fg-palette"
      aria-label="Spotlight"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        // A click on the dialog element itself is a click on the dimmed backdrop.
        if (event.target === dialogRef.current) hide();
      }}
    >
      {open && (
        <div className="fg-palette-panel fg-glass">
          <div className="fg-palette-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              autoFocus
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="fg-palette-list"
              aria-activedescendant={activeItem ? `fg-palette-${activeItem.id}` : undefined}
              aria-autocomplete="list"
              aria-label="Search projects, experience and links"
              placeholder="Search projects, experience and links"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
            />
            <button type="button" className="fg-kbd fg-palette-close" onClick={hide} aria-label="Close spotlight">
              esc
            </button>
          </div>

          <div className="fg-palette-heading" id="fg-palette-heading">
            {term ? "Results" : "Suggested"}
          </div>
          <ul ref={listRef} id="fg-palette-list" role="listbox" aria-labelledby="fg-palette-heading" className="fg-palette-list">
            {results.map((item, index) => (
              <li
                key={item.id}
                id={`fg-palette-${item.id}`}
                role="option"
                aria-selected={index === activeIndex}
                className="fg-palette-item"
                onMouseMove={() => setActive(index)}
                onClick={() => {
                  choose(item);
                  inputRef.current?.focus();
                }}
              >
                <span className="fg-palette-icon">
                  {item.image ? (
                    <Image src={item.image} alt="" width={72} height={72} sizes="36px" loading="eager" />
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={item.glyph} />
                    </svg>
                  )}
                </span>
                <span className="fg-palette-text">
                  <span className="fg-palette-title">{item.title}</span>
                  {item.subtitle && <span className="fg-palette-subtitle">{item.subtitle}</span>}
                </span>
                <span className="fg-palette-kind">{item.kind}</span>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="fg-palette-empty">Nothing matches &ldquo;{query.trim()}&rdquo;. Try a project name or a technology.</p>
          )}
          {/* Announces the new line when the shuffle row is chosen. */}
          <span className="fg-visually-hidden" aria-live="polite">
            {line.text}
          </span>

          <div className="fg-palette-foot" aria-hidden="true">
            <span><kbd className="fg-kbd">↑</kbd><kbd className="fg-kbd">↓</kbd> Move</span>
            <span><kbd className="fg-kbd">↵</kbd> Open</span>
            <span><kbd className="fg-kbd">esc</kbd> Close</span>
          </div>
        </div>
      )}
    </dialog>
  );
}
