import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE = "https://prasannawagh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Prasanna Wagh · Full-Stack Engineer",
  description:
    "Full-stack engineer in Pune. I lead the build of a tour booking marketplace live across Spain and Europe, and work on the whole slice: schema, API, interface and deploy.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Pune",
  ],
  authors: [{ name: "Prasanna Wagh" }],
  openGraph: {
    type: "website",
    url: SITE,
    title: "Prasanna Wagh · Full-Stack Engineer",
    description:
      "Four role portals on one backend, live across Spain and Europe. Case studies with the decisions and the measurements behind each number.",
    siteName: "Prasanna Wagh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanna Wagh · Full-Stack Engineer",
    description:
      "Full-stack engineer who works on the whole slice. Case studies with the architecture, the trade-offs and the measurements.",
  },
  alternates: { canonical: SITE },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#efefed",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prasanna Wagh",
  jobTitle: "Full-Stack Engineer",
  email: "mailto:prasannawagh146@gmail.com",
  telephone: "+91-7798701635",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/prasanna-wagh27",
    "https://www.linkedin.com/in/prasanna-wagh27",
  ],
  seeks: {
    "@type": "Demand",
    name: "Full-stack engineering roles, Pune, hybrid",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
    "System Design",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <div className="frame" id="top">
          {children}
        </div>
      </body>
    </html>
  );
}
