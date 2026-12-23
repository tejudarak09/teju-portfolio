import TopNav from "@/components/Sidebar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/MetricCards";
import ProofStrip from "@/components/StatCards";
import About from "@/components/About";
import Projects from "@/components/Projects";
import HowIWork from "@/components/Journey";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-inktext">
      <TopNav />
      <main>
        <Hero />
        <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <Capabilities />
          <ProofStrip />
          <About />
          <Projects />
          <HowIWork />
          <Skills />
          <Education />
          <Contact />
        </div>
      </main>
    </div>
  );
}
