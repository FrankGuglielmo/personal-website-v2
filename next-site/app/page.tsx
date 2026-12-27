import type { Metadata } from "next";
import ExperienceList from "@/components/ExperienceList";
import ScrollStory from "@/components/ScrollStory";
import SiteJsonLd from "@/components/SiteJsonLd";
import { pageMetadata, siteDescription, siteName } from "@/data/site";
import "./story.css";

export const metadata: Metadata = pageMetadata({
  title: siteName,
  description: siteDescription,
  path: "/",
});

export default function Home() {
  return (
    <main id="main" className="fg">
      <SiteJsonLd />
      <ScrollStory experience={<ExperienceList />} />
    </main>
  );
}
