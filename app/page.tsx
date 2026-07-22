import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Workflow } from "@/components/sections/Workflow";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

/**
 * Deliberately short: a recruiter scans a portfolio in a few screens, so the
 * page answers what she builds, what with, where she has worked, and how to
 * reach her — then stops. The résumé PDF carries the full detail.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Workflow />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
