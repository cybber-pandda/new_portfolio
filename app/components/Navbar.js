"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, animate } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";

let currentScrollAnimation = null;

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsubscribe;
  }, [scrollY]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    
    const sectionId = href.slice(1);
    setActiveSection(sectionId);

    const el = document.querySelector(href);
    if (el) {
      if (currentScrollAnimation) currentScrollAnimation.stop();

      const targetY = el.getBoundingClientRect().top + window.scrollY;

      currentScrollAnimation = animate(window.scrollY, targetY, {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => window.scrollTo(0, latest),
        onComplete: () => cleanUp(),
      });

      const stopAnimation = () => {
        if (currentScrollAnimation) currentScrollAnimation.stop();
        cleanUp();
      };

      const cleanUp = () => {
        window.removeEventListener("wheel", stopAnimation);
        window.removeEventListener("touchstart", stopAnimation);
      };

      window.addEventListener("wheel", stopAnimation, { passive: true });
      window.addEventListener("touchstart", stopAnimation, { passive: true });
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-8"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <nav
          className={`max-w-7xl mx-auto mt-4 rounded-2xl transition-all duration-300 ${
            scrolled
              ? "glass py-3 px-6 lg:px-8 shadow-lg shadow-black/30"
              : "py-4 px-6 lg:px-8"
          }`}
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between">
            <motion.a
              href="#about"
              onClick={(e) => { e.preventDefault(); handleNavClick("#about"); }}
              className="group inline-flex items-center align-middle"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
            >
              <span className="text-2xl font-bold tracking-tight gradient-text">
                JD.
              </span>
              <span className="text-2xl font-bold text-cyan-400 animate-pulse ml-0.5">
                _
              </span>
            </motion.a>

            <ul className="hidden md:flex items-center gap-1" role="list">
              {NAV_LINKS.map(({ label, href }) => {
                const sectionId = href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <li key={href}>
                    <motion.a
                      href={href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                      className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? "text-cyan-400"
                          : "text-slate-400 hover:text-white"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-lg bg-cyan-400/10 border border-cyan-400/20"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative">{label}</span>
                    </motion.a>
                  </li>
                );
              })}
            </ul>

            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
            </div>

            <motion.button
              className="md:hidden p-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen((v) => !v)}
              whileTap={{ scale: 0.9 }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-72 glass border-l border-white/10 p-6 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono-accent text-sm font-semibold text-white">
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-lg text-slate-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <ul className="space-y-2" role="list">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors font-medium"
                    >
                      <span className="font-mono-accent text-cyan-400 text-xs">0{i + 1}.</span>
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                  className="block text-center px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
