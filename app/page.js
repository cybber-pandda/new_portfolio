import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <>
      <AnimatedBackground />

      <Navbar />

      <main className="relative">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
