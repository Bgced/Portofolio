import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import About from "@/components/sections/About";
import Playground from "@/components/sections/Playground";
import Projects from "@/components/sections/Projects";
import Assistant from "@/components/sections/Assistant";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";
import { MARQUEE_STATUS } from "@/lib/content";

// Render per-request: HTML nggak boleh di-cache edge setahun penuh
// (s-maxage=31536000) supaya tiap push langsung kelihatan tanpa purge cache.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_STATUS} reverse duration={40} />
      <Marquee />
      <About />
      <Playground />
      <Projects />
      <Assistant />
      <Stack />
      <Contact />
    </>
  );
}
