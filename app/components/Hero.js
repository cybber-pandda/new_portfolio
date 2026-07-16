"use client";

import { motion } from "framer-motion";
import {
  Mail,
  ArrowRight,
  Download,
  Terminal,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, XTwitterIcon } from "./SocialIcons";

import { personal } from "../data/portfolio";

// ─── Stagger helpers ───────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Inline Developer SVG Illustration ────────────────────────
function DeveloperIllustration() {
  return (
    <svg
      viewBox="0 0 400 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Monitor */}
      <rect x="60" y="60" width="280" height="180" rx="12" fill="rgba(17,24,39,0.8)" stroke="rgba(6,182,212,0.4)" strokeWidth="1.5"/>
      <rect x="72" y="72" width="256" height="156" rx="6" fill="rgba(10,14,23,0.9)"/>
      {/* Screen glow */}
      <rect x="72" y="72" width="256" height="156" rx="6" fill="url(#screenGlow)" opacity="0.3"/>

      {/* Code lines */}
      <rect x="90" y="95" width="60" height="6" rx="3" fill="rgba(139,92,246,0.7)"/>
      <rect x="158" y="95" width="40" height="6" rx="3" fill="rgba(6,182,212,0.7)"/>
      <rect x="206" y="95" width="30" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>

      <rect x="100" y="113" width="80" height="6" rx="3" fill="rgba(6,182,212,0.5)"/>
      <rect x="188" y="113" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>

      <rect x="100" y="131" width="45" height="6" rx="3" fill="rgba(248,113,113,0.7)"/>
      <rect x="153" y="131" width="60" height="6" rx="3" fill="rgba(6,182,212,0.6)"/>

      <rect x="90" y="149" width="70" height="6" rx="3" fill="rgba(139,92,246,0.6)"/>
      <rect x="168" y="149" width="35" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>

      <rect x="100" y="167" width="90" height="6" rx="3" fill="rgba(6,182,212,0.4)"/>
      <rect x="198" y="167" width="40" height="6" rx="3" fill="rgba(248,113,113,0.5)"/>

      <rect x="90" y="185" width="55" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
      <rect x="153" y="185" width="70" height="6" rx="3" fill="rgba(6,182,212,0.5)"/>

      {/* Cursor blink */}
      <rect x="231" y="185" width="8" height="6" rx="1" fill="rgba(6,182,212,0.9)">
        <animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/>
      </rect>

      {/* Monitor stand */}
      <rect x="185" y="240" width="30" height="20" rx="2" fill="rgba(17,24,39,0.8)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>
      <rect x="160" y="258" width="80" height="8" rx="4" fill="rgba(17,24,39,0.8)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>

      {/* Floating badges */}
      <g transform="translate(310, 80)">
        <rect width="72" height="28" rx="8" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.4)" strokeWidth="1"/>
        <text x="10" y="19" fontFamily="monospace" fontSize="10" fill="rgba(6,182,212,0.9)">&lt;React /&gt;</text>
      </g>
      <g transform="translate(20, 100)">
        <rect width="60" height="28" rx="8" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.4)" strokeWidth="1"/>
        <text x="30" y="19" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(139,92,246,0.9)">Laravel</text>
      </g>
      <g transform="translate(330, 160)">
        <rect width="50" height="28" rx="8" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.4)" strokeWidth="1"/>
        <text x="25" y="19" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(59,130,246,0.9)">Inertia</text>
      </g>

      {/* Keyboard hint */}
      <rect x="120" y="278" width="160" height="28" rx="8" fill="rgba(17,24,39,0.6)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      {[0,1,2,3,4,5,6,7].map((i) => (
        <rect key={i} x={130 + i * 18} y="285" width="12" height="14" rx="3" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
      ))}

      <defs>
        <radialGradient id="screenGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
}

// ─── Social link ───────────────────────────────────────────────
function SocialLink({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors duration-200"
      style={{ border: "1px solid rgba(255,255,255,0.08)" }}
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.9 }}
    >
      <Icon size={18} />
    </motion.a>
  );
}

/**
 * Hero section — full viewport with staggered text reveal and illustration.
 */
export default function Hero() {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-20 pb-12"
      aria-label="Hero / About"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Content ─────────────────────────────── */}
          <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            {/* Eyebrow */}
            <motion.p
              variants={itemVariants}
              className="font-mono-accent text-sm text-cyan-400 tracking-widest uppercase"
            >
              <span className="mr-2 opacity-50">~/</span>Hello, world! I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            >
              <span className="text-white">
                {personal.name.split(" ").slice(0, 2).join(" ")}{" "}
              </span>
              <span className="gradient-text">
                {personal.name.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            {/* Role */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <Terminal size={20} className="text-cyan-400 shrink-0" />
              <span className="text-xl sm:text-2xl text-slate-300 font-medium">
                {personal.role}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-2xl sm:text-3xl font-semibold mt-6"
            >
              {personal.tagline.toLowerCase().includes("focused on qa & web development") ? (
                <>
                  <span className="text-white">Focused on </span>
                  <span className="gradient-text">QA & Web Development</span>
                </>
              ) : (
                <>
                  <span className="text-white">{personal.tagline.split(" ").slice(0, 3).join(" ")} </span>
                  <span className="gradient-text">{personal.tagline.split(" ").slice(3).join(" ")}</span>
                </>
              )}
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              {personal.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              <motion.button
                onClick={() => handleScroll("#projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow duration-200"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                View Projects
                <ArrowRight size={16} />
              </motion.button>
              <motion.a
                href={personal.resumeUrl}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-300 glass border border-white/10 hover:text-white hover:border-cyan-400/30 transition-colors duration-200"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Download size={16} />
                Resume
              </motion.a>
              <motion.button
                onClick={() => handleScroll("#contact")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-300 hover:text-white transition-colors duration-200"
                whileHover={{ scale: 1.04, x: 2 }}
                whileTap={{ scale: 0.96 }}
              >
                Contact Me
                <ArrowRight size={16} className="text-cyan-400" />
              </motion.button>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 pt-2"
            >
              <span className="text-xs font-mono-accent text-slate-600 mr-1">FIND ME ON</span>
              <SocialLink href={personal.socials.github} icon={GithubIcon} label="GitHub" />
              <SocialLink href={personal.socials.linkedin} icon={LinkedinIcon} label="LinkedIn" />
              {personal.socials.twitter && (
                <SocialLink href={personal.socials.twitter} icon={XTwitterIcon} label="Twitter / X" />
              )}
              <SocialLink href={personal.socials.email} icon={Mail} label="Email" />
            </motion.div>
          </motion.div>

          {/* ── Right: Illustration ───────────────────────── */}
          <motion.div
            className="hidden lg:flex justify-end items-center relative"
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Glow ring behind illustration */}
            <div
              className="absolute inset-0 rounded-3xl opacity-20"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(6,182,212,0.5) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            {/* Card */}
            <div
              className="relative glass rounded-3xl p-6 w-full max-w-md"
              style={{ border: "1px solid rgba(6,182,212,0.15)" }}
            >
              {/* Sparkle accent */}
              <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/40">
                <Sparkles size={12} className="text-white" />
              </div>
              <DeveloperIllustration />

              {/* Stats row */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { val: "BSIT", label: "Graduate" },
                  { val: "600h", label: "OJT Hrs" },
                  { val: "Certicode", label: "OJT Company" },
                ].map(({ val, label }) => (
                  <div
                    key={label}
                    className="text-center p-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <div className="text-lg font-bold gradient-text">{val}</div>
                    <div className="text-xs text-slate-500 font-mono-accent mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <span className="font-mono-accent text-xs text-slate-600 tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-cyan-400/60 to-transparent"
            animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
