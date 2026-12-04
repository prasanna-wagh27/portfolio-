/**
 * The work section. Three projects, one short paragraph each. The two client
 * products have private code, so there is nothing to link to for them.
 */

export type Project = {
  slug: string;
  n: string;
  name: string;
  /** Who it was for, and my part in it. */
  role: string;
  period?: string;
  /** Set when the product is live, shown as a pulsing marker. */
  liveNote?: string;
  link?: { href: string; label: string };
  summary: string;
  stack: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "tour-booking-marketplace",
    n: "01",
    name: "Tour Booking Marketplace",
    role: "Lead developer, Octogle Technologies",
    period: "2025 to now",
    liveNote: "Live in Spain and Europe",
    summary:
      "Tour operators list tours and assign guides. Customers browse, book and get updates. Four portals share one API, and an AI assistant answers customers from the help docs and live booking data.",
    stack: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis", "OpenAI"],
  },
  {
    slug: "recruiter-marketplace",
    n: "02",
    name: "Recruiter Marketplace",
    role: "Developer, Octogle Technologies",
    period: "2025",
    summary:
      "Employers post jobs. Recruiters bid on them and refer candidates for a commission. I built the permissions, the job matching and the candidate pipeline across the four views.",
    stack: ["React", "Vite", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    slug: "klino",
    n: "03",
    name: "Klino",
    role: "My own product",
    liveNote: "Live",
    link: { href: "https://klino.in", label: "klino.in" },
    summary:
      "Digital stamp cards for local shops and cafés. Guests join by scanning a QR code, with no app to install. Staff approve rewards from a queue, a fraud guard stops stamp farming, and guests can get a Google review drafted in English, Hindi or Hinglish.",
    stack: [],
  },
];
