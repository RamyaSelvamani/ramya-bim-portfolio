import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Projects } from "@/components/sections/Projects";
import { Principles } from "@/components/sections/Principles";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

/**
 * Single-page document, ordered for how a BIM Manager actually reads:
 * who she is → what she knows → what she has built → how she works →
 * where she has worked → supporting credentials → how to reach her.
 *
 * `<Certifications />` exists in components/sections but is deliberately not
 * rendered — see the note at the top of that file.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Principles />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
