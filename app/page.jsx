import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Playground from "@/components/sections/Playground";
import Projects from "@/components/sections/Projects";
import Assistant from "@/components/sections/Assistant";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";

// Render per-request: HTML nggak boleh di-cache edge setahun penuh
// (s-maxage=31536000) supaya tiap push langsung kelihatan tanpa purge cache.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <Hero />
      <Projects />
      <Playground />
      <About />
      <Assistant />
      <Stack />
      <Contact />
    </>
  );
}