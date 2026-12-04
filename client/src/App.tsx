import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

function App() {
  return (
    <MotionConfig reducedMotion="user"><div className="min-h-screen font-manrope text-foreground bg-background">
      <Navbar /><aside className="archive-note">Portfolio 02 · Earlier design <a href="https://antagonist01.github.io/shivam-dwivedi-portfolio/">View my current portfolio ↗</a></aside>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div></MotionConfig>
  );
}

export default App;
