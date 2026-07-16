"use client";

import { motion } from "framer-motion";
import { Mail, Code2, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, XTwitterIcon } from "./SocialIcons";
import { personal } from "../data/portfolio";


const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { icon: GithubIcon, href: personal.socials.github, label: "GitHub" },
  { icon: LinkedinIcon, href: personal.socials.linkedin, label: "LinkedIn" },
  { icon: XTwitterIcon, href: personal.socials.twitter, label: "X / Twitter" },
  { icon: Mail, href: personal.socials.email, label: "Email" },
];


/**
 * Footer component.
 */
export default function Footer() {
  const handleNavClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative border-t py-12"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* Gradient border */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-64"
        style={{
          background: "linear-gradient(to right, transparent, rgba(6,182,212,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.div
            className="cursor-pointer inline-flex items-center align-middle"
            whileHover={{ scale: 1.05 }}
            onClick={() => handleNavClick("#about")}
          >
            <span className="text-2xl font-bold tracking-tight gradient-text">
              JD.
            </span>
            <span className="text-2xl font-bold text-cyan-400 animate-pulse ml-0.5">
              _
            </span>
          </motion.div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2" role="list">
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleNavClick(href)}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.filter(s => s.href).map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          {/* Credit */}
          <p className="text-xs text-slate-600 text-center flex items-center gap-1.5 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} {personal.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
