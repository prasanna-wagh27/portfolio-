import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import RoadmapBoard from "@/components/RoadmapBoard";
import ScrollProgress from "@/components/ScrollProgress";
import { GOAL } from "@/lib/roadmap";

/**
 * A private working page. It is reachable from the footer and nowhere else:
 * not in the nav, not in the command menu, and not in search results.
 */
export const metadata: Metadata = {
  title: "Roadmap · Prasanna Wagh",
  description: "Interview preparation plan and progress.",
  robots: { index: false, follow: false, nocache: true },
};

export default function RoadmapPage() {
  return (
    <>
      <ScrollProgress />
      <Nav home={false} />

      <main>
        <section className="hero single">
          <div>
            <Link href="/" className="chip rise">
              ← Back to the site
            </Link>

            <p className="mono eyebrow rise mt-8">
              <i />
              private / not indexed
            </p>

            <h1 className="display sm rise max-w-[14ch]" style={{ "--d": "40ms" } as React.CSSProperties}>
              Interview roadmap
            </h1>

            <p className="lede rise" style={{ "--d": "80ms" } as React.CSSProperties}>
              {GOAL}
            </p>
          </div>
        </section>

        <RoadmapBoard />
      </main>

      <Footer roadmap={false} />
    </>
  );
}
