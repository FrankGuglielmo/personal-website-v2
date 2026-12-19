import type { Metadata } from "next";

export const siteUrl = "https://frankguglielmo.com";
export const siteName = "Frank Guglielmo";
export const siteTitle = "Frank Guglielmo — Forward Deployed Engineer";

/** First sentence of the homepage hero. */
export const heroLead =
  "Forward Deployed Engineer at Handshake and iOS developer.";

/** Second sentence of the homepage hero. */
export const heroSupport =
  "I build systems and apps that bring people together.";

export const siteDescription =
  "Frank Guglielmo is a Forward Deployed Engineer at Handshake and an iOS developer who builds systems and apps that bring people together.";

export const socialProfiles = [
  "https://github.com/FrankGuglielmo",
  "https://app.joinhandshake.com/profiles/frank",
  "https://www.linkedin.com/in/fdguglielmo/",
] as const;

export const resumePath = "/FrankGuglielmoResume-15.pdf";

export const ogImage = {
  url: "/images/og.png",
  width: 1200,
  height: 630,
  alt: "Frank Guglielmo, Forward Deployed Engineer and iOS developer",
} as const;

/** Square portrait, used where a photo of the person is wanted. */
export const portraitPath = "/images/headshot-no-bg.png";

/** Public routes that should be indexed. Playground is omitted. */
export const indexablePaths = [
  "/",
  "/terms",
  "/Atom/support",
  "/Atom/privacy",
  "/Librario/support",
  "/Librario/privacy",
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return siteUrl;
  return `${siteUrl}${path}`;
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  /** Path beginning with "/", or "/" for the homepage. */
  path: string;
  index?: boolean;
}): Metadata {
  const isHome = path === "/";
  const canonical = absoluteUrl(path);
  const fullTitle = isHome ? siteTitle : `${title} · ${siteName}`;

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      url: canonical,
      siteName,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
