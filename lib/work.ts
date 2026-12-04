/**
 * The work section. Three projects, one short paragraph each. The two client
 * products have private code, so there is nothing to link to for them.
 */

export type Project = {
  slug: string;
  name: string;
  /** Small label above the title. */
  label: string;
  /** Set when the product is live, shown as a pulsing marker. */
  live?: boolean;
  link?: { href: string; label: string };
  summary: string;
  stack: string[];
  art: "route" | "match" | "stamp";
};

export const PROJECTS: Project[] = [
  {
    slug: "tour-booking-marketplace",
    name: "Tour Booking Marketplace",
    label: "Octogle · live in Spain and Europe",
    live: true,
    summary:
      "Walking tours, boat trips and local activities. Operators list their tours, guides see their day, and travellers book in a few taps.",
    stack: ["React", "Node.js", "PostgreSQL", "Redis", "OpenAI"],
    art: "route",
  },
  {
    slug: "recruiter-marketplace",
    name: "Recruiter Marketplace",
    label: "Octogle · client project",
    summary:
      "Employers post jobs, recruiters bid to fill them, and they earn a commission when the hire goes through. I built the bidding, the commissions and the matching.",
    stack: ["React", "Vite", "TypeScript", "Node.js"],
    art: "match",
  },
  {
    slug: "klino",
    name: "Klino",
    label: "My own product · live",
    live: true,
    link: { href: "https://klino.in", label: "klino.in" },
    summary:
      "Paper stamp cards, without the paper. Cafés and local shops use it to bring people back: scan a QR code, collect stamps, get the free coffee. No app to install.",
    stack: [],
    art: "stamp",
  },
];
