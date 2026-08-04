"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ExternalLink,
  X,
  ArrowUpRight,
  Star,
  FileText,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { projects } from "../data/portfolio";

const CATEGORIES = ["All", "Capstone", "Client Project", "Prototype", "Personal"];

function ProjectThumbnail({ gradient, accentColor, title }) {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect width="400" height="220" fill="#0a0e17" />
      <rect width="400" height="220" fill={`url(#grad-${title.replace(/\s/g, "")})`} opacity="0.6" />
      <rect x="20" y="20" width="360" height="180" rx="8" fill="rgba(17,24,39,0.8)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <circle cx="38" cy="36" r="5" fill="#ff5f57" />
      <circle cx="54" cy="36" r="5" fill="#febc2e" />
      <circle cx="70" cy="36" r="5" fill="#28c840" />
      <rect x="86" y="28" width="254" height="16" rx="4" fill="rgba(255,255,255,0.05)" />
      <rect x="36" y="60" width="120" height="12" rx="3" fill={accentColor} opacity="0.7" />
      <rect x="36" y="82" width="200" height="8" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="36" y="98" width="160" height="8" rx="3" fill="rgba(255,255,255,0.1)" />
      <rect x="36" y="120" width="80" height="28" rx="6" fill={accentColor} opacity="0.8" />
      <rect x="220" y="56" width="144" height="130" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <rect x="232" y="72" width="80" height="8" rx="3" fill="rgba(255,255,255,0.2)" />
      <rect x="232" y="88" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      <rect x="232" y="110" width="100" height="40" rx="6" fill={accentColor} opacity="0.15" />
      <defs>
        <linearGradient id={`grad-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor={accentColor} stopOpacity="0.3" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const screenshots = project?.screenshots?.length
    ? project.screenshots
    : project?.image
      ? [{ src: project.image, alt: project.title, label: project.title }]
      : [];
  const currentScreenshot = screenshots[activeImage];

  useEffect(() => {
    setActiveImage(0);
  }, [project?.id]);

  const showPreviousImage = () => {
    setActiveImage((index) => (index - 1 + screenshots.length) % screenshots.length);
  };

  const showNextImage = () => {
    setActiveImage((index) => (index + 1) % screenshots.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            layoutId={`project-card-${project.id}`}
          >
            <motion.div
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass rounded-2xl pointer-events-auto"
              style={{ border: `1px solid ${project.accentColor}33` }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {currentScreenshot ? (
                <div className="bg-slate-950 border-b border-white/5">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={currentScreenshot.src}
                      alt={currentScreenshot.alt || project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-contain"
                    />

                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPreviousImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
                          aria-label="Show previous project screenshot"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          type="button"
                          onClick={showNextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
                          aria-label="Show next project screenshot"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}

                    <a
                      href={currentScreenshot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
                      aria-label="Open full-size screenshot"
                    >
                      <Maximize2 size={17} />
                    </a>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-t border-white/5 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {currentScreenshot.label || project.title}
                      </p>
                      {currentScreenshot.description && (
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {currentScreenshot.description}
                        </p>
                      )}
                    </div>
                    {screenshots.length > 1 && (
                      <span className="shrink-0 font-mono-accent text-xs text-slate-500">
                        {activeImage + 1} / {screenshots.length}
                      </span>
                    )}
                  </div>

                  {screenshots.length > 1 && (
                    <div className="scrollbar-hide flex gap-2 overflow-x-auto border-t border-white/5 px-4 py-3">
                      {screenshots.map((screenshot, index) => (
                        <button
                          type="button"
                          key={screenshot.src}
                          onClick={() => setActiveImage(index)}
                          className={`relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg border transition-all ${
                            index === activeImage
                              ? "border-cyan-400 ring-2 ring-cyan-400/20"
                              : "border-white/10 opacity-60 hover:border-white/25 hover:opacity-100"
                          }`}
                          aria-label={`Show ${screenshot.label || `screenshot ${index + 1}`}`}
                          aria-pressed={index === activeImage}
                        >
                          <Image
                            src={screenshot.src}
                            alt=""
                            fill
                            sizes="112px"
                            className="object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-48 overflow-hidden">
                  <ProjectThumbnail {...project} />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="font-mono-accent text-xs text-slate-500">{project.year}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                    {project.role && (
                      <p className="text-cyan-400 font-medium text-sm mt-1">{project.role}</p>
                    )}
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>

                <p className="text-slate-400 text-base leading-relaxed mb-4">
                  {project.longDescription}
                </p>

                {project.achievements && (
                  <ul className="list-disc list-outside ml-5 text-slate-300 text-base leading-relaxed mb-6 space-y-2">
                    {project.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                {project.docs && project.docs.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs font-mono-accent text-slate-500 uppercase tracking-wider mb-2">
                      Documentation & Assets
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {project.docs.map((doc) => (
                        <motion.a
                          key={doc.label}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-400 border border-white/5 bg-white/5 hover:text-white hover:bg-white/10 hover:border-white/10 transition-colors duration-200 min-h-[44px]"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <FileText size={13} className="text-cyan-400" />
                          {doc.label}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  {project.liveUrl && project.liveUrl !== "#" && project.liveUrl !== "" && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                      style={{
                        background: `linear-gradient(135deg, ${project.accentColor}cc, ${project.accentColor}55)`,
                        boxShadow: `0 4px 16px ${project.accentColor}33`,
                      }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </motion.a>
                  )}
                  {project.githubUrl && project.githubUrl !== "" && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 glass border border-white/10 hover:text-white hover:border-white/20 transition-colors"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <GithubIcon size={15} />
                      GitHub
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ProjectCard({ project, onClick, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group glass rounded-2xl overflow-hidden cursor-pointer hover:border-opacity-30 transition-all duration-300"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      whileHover={{ y: -6, boxShadow: `0 24px 48px ${project.accentColor}22` }}
      onClick={() => onClick(project)}
    >
      <div className="relative h-44 overflow-hidden">
        <motion.div
          className="relative w-full h-full bg-slate-900"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top"
            />
          ) : (
            <ProjectThumbnail {...project} />
          )}
        </motion.div>

        {((project.liveUrl && project.liveUrl !== "#" && project.liveUrl !== "") || (project.githubUrl && project.githubUrl !== "")) && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            {project.liveUrl && project.liveUrl !== "#" && project.liveUrl !== "" && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLink size={16} />
              </motion.a>
            )}
            {project.githubUrl && project.githubUrl !== "" && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`View ${project.title} on GitHub`}
              >
                <GithubIcon size={16} />
              </motion.a>
            )}
          </div>
        )}

        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500/80 to-blue-600/80 text-white backdrop-blur-sm">
            <Star size={10} fill="currentColor" />
            Featured
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white leading-tight group-hover:text-cyan-400 transition-colors duration-200">
            {project.title}
          </h3>
          <ArrowUpRight
            size={16}
            className="text-slate-600 group-hover:text-cyan-400 transition-colors duration-200 shrink-0 mt-0.5"
          />
        </div>

        <p className="text-slate-400 text-base leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
          {project.tags.length > 4 && (
            <span className="tag-pill text-slate-500">+{project.tags.length - 4}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section id="projects" className="relative py-24 sm:py-32 scroll-mt-24" aria-label="Projects">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            ref={headerRef}
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono-accent text-sm text-cyan-400 tracking-widest uppercase mb-3">
              <span className="opacity-50 mr-2">03.</span>What I've built
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white section-line">
              Projects & Work
            </h2>
            <p className="mt-5 text-slate-400 text-base md:text-lg max-w-xl">
              A selection of projects spanning web applications, open-source tools, and production systems. Click any card for details.
            </p>
          </motion.div>

          <div className="md:hidden flex items-center justify-end gap-1.5 text-[11px] font-mono-accent text-cyan-400/50 tracking-wider uppercase mb-3">
            <span>Swipe to scroll</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </div>

          <motion.div
            className="flex gap-2 overflow-x-auto scrollbar-hide mb-10 md:flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 min-h-[44px] whitespace-nowrap shrink-0 ${activeFilter === cat
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                  }`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {activeFilter === cat && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-400/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{cat}</span>
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0"
                >
                  <ProjectCard
                    project={project}
                    onClick={setSelectedProject}
                    index={i}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
