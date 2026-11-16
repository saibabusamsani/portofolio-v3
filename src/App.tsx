import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { Toaster, toast } from "sonner";
import { Footer } from "./components/layout/Footer";
import { NavBar } from "./components/layout/NavBar";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { TopButton } from "./components/layout/TopButton";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { RainBackground } from "./components/ui/RainBackground";

export default function App() {
  useEffect(() => { toast.success("Welcome to my portfolio!"); }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Toaster richColors theme="dark" />
      <RainBackground />
      <ScrollProgress />
      <NavBar />
      <div className="relative z-10">
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <TopButton />
    </MotionConfig>
  );
}
