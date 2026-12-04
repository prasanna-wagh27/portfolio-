import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Masthead from "@/components/Masthead";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Education from "@/components/Education";
import Toolkit from "@/components/Toolkit";
import Contributions from "@/components/Contributions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-5 focus:py-2.5 focus:text-note focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Masthead />
        <Experience />
        <Work />
        <Education />
        <Toolkit>
          <Contributions />
        </Toolkit>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
