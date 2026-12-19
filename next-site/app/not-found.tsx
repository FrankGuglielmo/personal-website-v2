import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on frankguglielmo.com.",
};

export default function NotFound() {
  return (
    <main id="main" className="fg fg-missing">
      <div className="fg-wrap">
        <h1>This page isn&rsquo;t here.</h1>
        <p>The link may be old, or the page may have moved. Everything on the site is one step from the home page.</p>
        <div className="fg-cta">
          <Link className="fg-btn" href="/">Go to the home page</Link>
          <Link className="fg-btn fg-btn-quiet" href="/#projects">See my projects</Link>
        </div>
      </div>
    </main>
  );
}
