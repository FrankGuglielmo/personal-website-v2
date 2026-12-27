export type Project = {
  id: number;
  /** URL segment for the project's page: /projects/<slug> */
  slug: string;
  title: string;
  /** Short name shown under the icon in the Dock. */
  shortTitle?: string;
  /** Square app icon. */
  icon: string;
  /** Larger screenshot or artwork shown on the project page and featured tiles. */
  imageSrc: string;
  imageAlt: string;
  /** Whether imageSrc is a tall phone screenshot rather than a wide image. */
  phoneShot?: boolean;
  /** Phone screenshots shown side by side, in place of imageSrc. */
  screens?: { src: string; alt: string; width: number; height: number }[];
  cardDescription: string;
  technologies: string[];
  url?: string;
  urlLabel?: string;
  projectDescription: string;
  blurb: string;
  /** Where the project was built, when it was for a company or school. */
  builtAt?: string;
  /** Recognition shown as a small badge. */
  badge?: string;
  featured?: boolean;
  /** Marks the most recent project, which the spotlight suggests first. */
  latest?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "spot",
    title: "Spot",
    icon: "/images/icons/spot.svg",
    imageSrc: "/images/projects/spot-map.png",
    imageAlt: "Spot showing a map and a list of nearby work spaces",
    phoneShot: true,
    cardDescription: "An iOS app that connects you to nearby places to study and work.",
    technologies: ["Swift", "SwiftUI", "Python", "gRPC"],
    projectDescription: "An iOS app to help connect users to nearby remote work spaces.",
    blurb: "Client built with Swift/SwiftUI, communicating with a Python gRPC backend to match users with nearby study/work spots.",
    builtAt: "University of San Francisco",
    badge: "1st place, hackathon",
  },
  {
    id: 3,
    slug: "librario",
    title: "Librario",
    icon: "/images/projects/librario.png",
    imageSrc: "/images/projects/librario.png",
    imageAlt: "Librario app icon, a koala in a graduation cap reading a book",
    screens: [
      { src: "/images/projects/librario-board.webp", alt: "A Librario game in progress: a board of letter tiles at level 9 with a score of 85,250", width: 840, height: 1721 },
      { src: "/images/projects/librario-home.webp", alt: "Librario's main menu, with its koala mascot reading in a library and book-shaped buttons", width: 840, height: 1721 },
      { src: "/images/projects/librario-library.webp", alt: "My Library in Librario, listing bookmarked words with their meanings and best scores", width: 840, height: 1721 },
    ],
    cardDescription: "A word puzzle game for iOS with live leaderboards.",
    technologies: ["Swift", "SwiftUI", "GameKit"],
    url: "https://apps.apple.com/us/app/librario/id6713957281",
    urlLabel: "Get it on the App Store",
    projectDescription: "A grid-based word puzzle with leaderboards and custom letter generation.",
    blurb: "Real-time leaderboards via GameKit and dynamic letter generation for engaging gameplay.",
    badge: "On the App Store",
    featured: true,
    latest: true,
  },
  {
    id: 2,
    slug: "raum",
    title: "Raum",
    icon: "/images/projects/Raum.png",
    imageSrc: "/images/projects/Raum.png",
    imageAlt: "Raum logo, a purple letter R",
    cardDescription: "A macOS daemon that lets your Mac control Roku devices.",
    technologies: ["Swift", "Go", "Kafka"],
    projectDescription: "A macOS daemon that relays Mac state changes to Roku's IoT cloud so users can control devices via their Mac.",
    blurb: "Swift daemon with a Go backend sending events via Kafka to Roku's IoT infrastructure.",
    builtAt: "Roku",
  },
  {
    id: 6,
    slug: "clixz",
    title: "Clixz",
    icon: "/images/projects/clixz_logo_white.png",
    imageSrc: "/images/projects/clixz_logo_white.png",
    imageAlt: "Clixz logo, two hands framing a spark",
    cardDescription: "Photo sharing for local events.",
    technologies: ["React.js", "Django", "AWS S3", "Docker"],
    url: "https://clixz.org",
    urlLabel: "Visit clixz.org",
    projectDescription: "A full-stack app for discovering and sharing event photos.",
    blurb: "Frontend on Vercel, Django backend, media on AWS S3; Auth0 for authentication.",
    badge: "1st place, hackathon",
  },
  {
    id: 5,
    slug: "googs",
    title: "Search Engine: Googs",
    shortTitle: "Googs",
    icon: "/images/projects/googs-icon.jpg",
    imageSrc: "/images/projects/GoogsWebsite.png",
    imageAlt: "Googs home page with a search box on a pink and orange gradient",
    cardDescription: "A search engine built from scratch on an inverted index.",
    technologies: ["Java", "Jetty Servlets", "HTML", "CSS"],
    projectDescription: "A full-stack app that crawls the web and builds an in-memory inverted index.",
    blurb: "Users can search for websites by keywords; backend powered by Java and Jetty Servlets.",
    builtAt: "University of San Francisco",
  },
  {
    id: 4,
    slug: "spotify",
    title: "Spotify Song Analysis",
    shortTitle: "Song Analysis",
    icon: "/images/icons/song-analysis.svg",
    imageSrc: "/images/projects/SpotifyWebsite.png",
    imageAlt: "Opening screen of the song analysis site",
    cardDescription: "Interactive D3.js charts of what makes songs popular.",
    technologies: ["HTML", "CSS", "D3.js", "Bootstrap"],
    url: "https://frankieg14.github.io/",
    urlLabel: "Open the site",
    projectDescription: "A D3.js website that visualizes popular Spotify song data.",
    blurb: "Hosted on GitHub Pages; built with D3.js and Bootstrap to explore trends in popular songs.",
    builtAt: "University of San Francisco",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug.toLowerCase());
}
