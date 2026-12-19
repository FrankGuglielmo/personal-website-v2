import type { Metadata, Viewport } from "next";
import Script from "next/script";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Analytics } from "@vercel/analytics/next"
import { ogImage, siteDescription, siteName, siteTitle, siteUrl } from "@/data/site";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/FrankGuglielmo192.png", sizes: "192x192", type: "image/png" },
      { url: "/FrankGuglielmo512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/FrankGuglielmo192.png", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased text-[--color-text]">
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function(){
              try{
                var stored=localStorage.getItem('theme');
                var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
                var isDark = stored==='dark' || (!stored && prefersDark);
                document.documentElement.classList.remove('dark','light');
                document.documentElement.classList.add(isDark ? 'dark' : 'light');
              }catch(e){}
            })();
          `}
        </Script>
        <a href="#main" className="fg-skip">Skip to content</a>
        <SiteNav />
        <div className="site-content">
          {children}
          <SiteFooter />
          <Analytics />
        </div>
      </body>
    </html>
  );
}
