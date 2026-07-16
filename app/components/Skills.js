"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Monitor, Server, Cloud, Wrench, Shield, Sparkles } from "lucide-react";
import { skills } from "../data/portfolio";

// ─── Icon map ──────────────────────────────────────────────────
const ICON_MAP = { Monitor, Server, Cloud, Wrench, Shield, Sparkles };

// ─── Animation variants ────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// ─── Skill pill ────────────────────────────────────────────────
function SkillPill({ name }) {
  return (
    <motion.div
      variants={tagVariants}
      className="relative group"
      whileHover={{ scale: 1.04 }}
    >
      <div
        className="glass rounded-xl px-4 py-2 cursor-default transition-all duration-200 group-hover:border-cyan-400/30"
        style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <span className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors block">
          {name}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Category card ─────────────────────────────────────────────
function CategoryCard({ category, icon, items }) {
  const Icon = ICON_MAP[icon] ?? Monitor;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className="glass rounded-2xl p-6 group hover:border-cyan-400/20 transition-all duration-300"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(6,182,212,0.08)" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 flex items-center justify-center group-hover:border-cyan-400/40 transition-colors duration-300">
          <Icon size={18} className="text-cyan-400" />
        </div>
        <h3 className="text-base font-semibold text-white">{category}</h3>
      </div>

      {/* Skills grid */}
      <motion.div
        className="grid gap-2"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {items.map((skillName) => (
          <SkillPill key={skillName} name={skillName} />
        ))}
      </motion.div>
    </motion.div>
  );
}

// ─── Floating tech badge (decorative) ─────────────────────────
function TechBadge({ name, x, y, delay }) {
  return (
    <motion.div
      className="absolute font-mono-accent text-xs px-3 py-1.5 rounded-lg glass border border-white/10 text-slate-400 pointer-events-none hidden lg:block"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      animate={{
        y: [0, -8, 0],
        transition: { duration: 4 + delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {name}
    </motion.div>
  );
}

/**
 * Skills section — grouped by category with proficiency bars.
 */
export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 sm:py-32 scroll-mt-24" aria-label="Skills">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono-accent text-sm text-cyan-400 tracking-widest uppercase mb-3">
            <span className="opacity-50 mr-2">02.</span>What I work with
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white section-line">
            Skills & Tech Stack
          </h2>
          <p className="mt-5 text-slate-400 max-w-xl">
            A curated overview of the technologies I use daily to build fast, reliable, and beautiful products — from frontend to infrastructure.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skills.map((group) => (
            <CategoryCard key={group.category} {...group} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
