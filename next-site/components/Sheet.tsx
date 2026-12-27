"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  /** The thing that was tapped. The sheet grows out of it and shrinks back into it. */
  origin: RefObject<HTMLElement | null>;
  /** Id of the heading inside that names the sheet. */
  labelledBy: string;
  closeLabel: string;
  /** Sits beside the X and stays put while the sheet scrolls. */
  action?: ReactNode;
  children: ReactNode;
};

/** A modal sheet. Closes from its X, a tap outside it, or Escape. */
export default function Sheet({ open, onClose, origin, labelledBy, closeLabel, action, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;

    const grow = (reverse: boolean) => {
      const from = origin.current?.getBoundingClientRect();
      const to = el.getBoundingClientRect();
      if (!from || !to.width || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
      const small = {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
        opacity: 0,
      };
      const full = { transform: "none", opacity: 1 };
      return el.animate(reverse ? [full, small] : [small, full], {
        duration: reverse ? 220 : 380,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      });
    };

    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Reopened while still shrinking: drop that animation so it can't close the sheet.
    el.getAnimations().forEach((animation) => animation.cancel());
    if (!el.open) el.showModal();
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
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // The page fills the dialog, so a click on the dialog itself is a click on the backdrop.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="st-sheet-page">
        <div className="st-sheet-close">
          {action}
          <button type="button" className="fg-mode" onClick={onClose} aria-label={closeLabel}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
