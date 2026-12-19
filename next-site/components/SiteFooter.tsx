"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { resumePath, socialProfiles } from "@/data/site";
import { toggleTheme, useIsDark } from "@/lib/theme";

const cities = [
  { label: "New York", timeZone: "America/New_York" },
  { label: "San Francisco", timeZone: "America/Los_Angeles" },
];

function Clocks() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="fg-clocks">
      {now &&
        cities.map((city) => (
          <span key={city.label}>
            {city.label}{" "}
            {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: city.timeZone })}
          </span>
        ))}
    </div>
  );
}

const chromelessRoutes = ["/codenames", "/impostor", "/taboo"];

export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const isDark = useIsDark();
  if (chromelessRoutes.some((route) => pathname.startsWith(route))) return null;

  const [github, handshake, linkedin] = socialProfiles;
  return (
    <footer className="fg-footer">
      <div className="fg-wrap">
        <nav aria-label="Elsewhere">
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={handshake} target="_blank" rel="noreferrer">Handshake</a>
          <a href={resumePath} target="_blank" rel="noreferrer">Resume</a>
          <button type="button" className="fg-footer-mode" onClick={(event) => toggleTheme(event.currentTarget)}>
            {isDark ? "Light appearance" : "Dark appearance"}
          </button>
        </nav>
        <Clocks />
      </div>
    </footer>
  );
}
