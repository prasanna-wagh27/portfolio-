/**
 * The work section, in the order it appears on the page. The two client
 * products have private code, so there is nothing to link to for them.
 */

export type Project = {
  slug: string;
  name: string;
  /** Small label next to the number, e.g. where it's live. */
  label?: string;
  /** Set when the product is live, shown as a pulsing marker. */
  live?: boolean;
  /** Role and company, or "Solo build". */
  role: string;
  period: string;
  link?: { href: string; label: string };
  /** What the product is. */
  about: string;
  /** What I built in it. */
  built: string;
  stack: string[];
  art: "route" | "match" | "stamp";
};

export const PROJECTS: Project[] = [
  {
    slug: "tour-booking-marketplace",
    name: "Tour Booking Marketplace",
    label: "Live in Spain and Europe",
    live: true,
    role: "Full-Stack Engineer, Octogle Technologies",
    period: "Jul 2025 – Present",
    about:
      "Multi-sided booking platform for walking tours, boat trips, and local activities, built from scratch with three engineers.",
    built:
      "Four role portals (Customer, Guide, Tour Operator, Admin) on one Node.js and PostgreSQL API, with Redis caching, BullMQ queues, and OpenAI workflows for support and tour onboarding.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "pgvector",
      "TypeORM",
      "Redis",
      "BullMQ",
      "OpenAI API",
      "Docker",
      "Railway",
    ],
    art: "route",
  },
  {
    slug: "recruiter-marketplace",
    name: "Recruiter Marketplace",
    role: "Full-Stack Engineer, Octogle Technologies",
    period: "2025",
    about:
      "B2B hiring marketplace where employers post roles, independent recruiters refer candidates for commission, and admins handle disputes.",
    built:
      "Built the relationship-scoped access control, job-matching workflows, and explicit candidate pipeline across all four portals on shared database records.",
    stack: ["React", "Vite", "TypeScript", "Node.js", "PostgreSQL", "JWT"],
    art: "match",
  },
  {
    slug: "klino",
    name: "Klino",
    label: "klino.in",
    live: true,
    role: "Solo build",
    period: "2026",
    link: { href: "https://klino.in", label: "Visit klino.in" },
    about:
      "Browser-based digital loyalty and stamp card SaaS for local businesses with no app install for customers.",
    built:
      "Built end to end with QR onboarding, branded business pages, staff redemption approvals, multi-location support, and velocity-based fraud controls.",
    stack: [],
    art: "stamp",
  },
];
