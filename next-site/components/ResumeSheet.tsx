"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { resumePath, siteName } from "@/data/site";

type Props = {
  open: boolean;
  onClose: () => void;
  /** The small sheet of paper this one grows out of. */
  origin: RefObject<HTMLElement | null>;
  children: ReactNode;
};

/** The resume at reading size: the page in Frank's hand grows into this dialog. */
export default function ResumeSheet({ open, onClose, origin, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;

    const grow = (reverse: boolean) => {
      const from = origin.current?.getBoundingClientRect();
      const to = el.getBoundingClientRect();
      if (!from || !to.width || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
      const small = {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height}) rotate(4deg)`,
        opacity: 0.4,
      };
      const full = { transform: "none", opacity: 1 };
      return el.animate(reverse ? [full, small] : [small, full], {
        duration: reverse ? 260 : 460,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      });
    };

    const root = document.documentElement;
    root.style.overflow = "hidden";
    el.showModal();
    el.scrollTop = 0;
    grow(false);

    return () => {
      root.style.overflow = "";
      const shrink = grow(true);
      if (shrink) shrink.onfinish = () => el.close();
      else el.close();
    };
  }, [open, origin]);

  return (
    <dialog
      ref={dialog}
      className="st-sheet"
      aria-labelledby="resume-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="st-sheet-page">
        <header>
          <div>
            <h2 id="resume-title">{siteName}</h2>
            <p>Where I&rsquo;ve worked, most recent first.</p>
          </div>
          <button type="button" className="fg-mode" onClick={onClose} aria-label="Close resume">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        {children}
        <a className="fg-btn fg-btn-quiet" href={resumePath} target="_blank" rel="noreferrer">Download resume</a>
      </div>
    </dialog>
  );
}
