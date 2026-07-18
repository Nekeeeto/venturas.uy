import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhatWeBuild } from "@/components/WhatWeBuild";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { CTAFinal } from "@/components/CTAFinal";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWeBuild />
        <div className="fade-divider" />
        <Portfolio />
        <div className="fade-divider" />
        <Process />
      </main>
      <CTAFinal />
      <Footer />
    </>
  );
}
