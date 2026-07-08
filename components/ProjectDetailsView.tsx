import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, ArrowLeft, Github, Globe } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailsViewProps {
  project: Project;
  index: number;
  onClose: () => void;
}

export const ProjectDetailsView: React.FC<ProjectDetailsViewProps> = ({ project, index, onClose }) => {
  // Prevent body scroll when details view is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const subtitle = project.subtitle || "FEATURED INNOVATION";
  const date = project.date || "2025";
  const problem = project.problem || project.description;
  const outcomes = project.outcomes || [
    "Fully Responsive Deployment",
    "Optimized Performance & SEO",
    "Pristine Custom Design Layout"
  ];
  const architectureTitle = project.architectureTitle || "SYSTEM ARCHITECTURE FLOW";
  
  const defaultDiagram = `  +-------------------+
  |    Client App     | ---> Interactive UI View
  +-------------------+
            |
            v API Requests / REST Sync
  +-------------------+
  |  Backend Service  | ---> Business Logic Layer
  +-------------------+
            |
            v Query & Cache Storage
  +-------------------+
  |  Database Engine  | ---> Secure Storage Hub
  +-------------------+`;

  const architectureDiagram = project.architectureDiagram || defaultDiagram;

  const systemFlow = project.systemFlow || (project.features && project.features.length > 0 ? project.features : [
    "Initializes client-side routing and local caching state.",
    "Coordinates state transitions via real-time reactive event handlers.",
    "Persists essential structured records inside secondary durable local database."
  ]);

  const hardDecisions = project.hardDecisions || [
    "Utilized component modularity to prevent single-file token bloat and optimize rendering speeds.",
    "Decided on a clean dark slate design paradigm with high contrast accents for superior visual readability.",
    "Enforced a strict data-sanitization protocol on the front-end to protect communication pipelines."
  ];

  const tradeoffs = project.tradeoffs || [
    "Sacrificed deep offline writes in favor of low-latency cloud synchronization and persistent storage reliability.",
    "Traded standard layout packages for highly optimized bespoke tailwind grids to reduce footprint size."
  ];

  const whatIBuilt = project.whatIBuilt || [
    "Developed the full responsive client interface, responsive layout components, and custom data-binding connectors."
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-[#050505]/95 text-zinc-900 flex flex-col overflow-hidden backdrop-blur-md"
      id="project-detail-overlay"
    >
      {/* Floating Close Button in Gutter */}
      <button
        onClick={onClose}
        className="fixed top-6 right-6 z-50 p-3 text-zinc-400 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 rounded-full border border-zinc-800/80 transition-all shadow-lg"
        title="Close View"
        id="project-gutter-close"
      >
        <X size={20} />
      </button>

      {/* Scrollable Container (Black background around floating white sheet) */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-black/90 py-4 md:py-12" id="project-scroll-container">
        <div 
          className="w-full max-w-4xl mx-auto bg-white text-zinc-900 shadow-2xl min-h-screen relative px-6 md:px-16 py-12 md:py-16 flex flex-col gap-10 sm:gap-12"
          id="project-white-sheet"
        >
          {/* Back Button & Navigation Path */}
          <div className="flex items-center flex-wrap gap-4" id="project-sheet-header">
            <button
              onClick={onClose}
              className="border border-black px-4 py-2 text-xs font-mono tracking-widest uppercase hover:bg-black hover:text-white transition-all duration-200 select-none cursor-pointer flex items-center justify-center gap-2"
              id="project-back-btn"
            >
              <span>← BACK</span>
            </button>
            <span className="text-xs font-mono text-zinc-400 tracking-wider">
              ~/projects/{project.title.toLowerCase().replace(/\s+/g, '')}
            </span>
          </div>

          {/* Title and Date Row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 mt-4" id="project-title-row">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tighter text-black uppercase leading-none select-none">
              {project.title}
            </h1>
            <span className="text-sm sm:text-base font-mono text-zinc-500 shrink-0 uppercase tracking-widest">
              {date}
            </span>
          </div>

          {/* Subtitle */}
          <div className="text-xs sm:text-sm font-mono text-zinc-500 uppercase tracking-[0.2em] -mt-4 select-none">
            {subtitle}
          </div>

          {/* Divider */}
          <hr className="border-t border-zinc-200 w-full" />

          {/* PROBLEM Section */}
          <div className="space-y-3" id="section-problem">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              PROBLEM
            </span>
            <p className="text-zinc-800 text-base sm:text-lg md:text-xl font-light leading-relaxed">
              {problem}
            </p>
          </div>

          {/* ARCHITECTURE Section */}
          <div className="space-y-4" id="section-architecture">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              ARCHITECTURE – {architectureTitle}
            </span>
            <div className="bg-[#050505] border border-zinc-800 rounded-lg p-5 sm:p-8 overflow-x-auto shadow-inner">
              <pre className="font-mono text-[10px] sm:text-xs md:text-sm text-cyan-400 leading-relaxed whitespace-pre font-medium select-all">
                {architectureDiagram}
              </pre>
            </div>
          </div>

          {/* STACK Section */}
          <div className="space-y-3" id="section-stack">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              STACK
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-zinc-100 text-zinc-800 text-xs font-mono border border-zinc-200 tracking-wide uppercase transition-colors rounded-sm hover:bg-zinc-200 select-none"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* SYSTEM FLOW Section */}
          <div className="space-y-3" id="section-system-flow">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              SYSTEM FLOW
            </span>
            <div className="space-y-3">
              {systemFlow.map((flow, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="text-blue-500 font-mono text-base select-none mt-[1px] shrink-0">—</span>
                  <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-light">
                    {flow}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* HARD DECISIONS Section */}
          <div className="space-y-3" id="section-hard-decisions">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              HARD DECISIONS
            </span>
            <div className="space-y-3">
              {hardDecisions.map((decision, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="text-blue-500 font-mono text-base select-none mt-[1px] shrink-0">—</span>
                  <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-light">
                    {decision}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TRADEOFFS Section */}
          <div className="space-y-3" id="section-tradeoffs">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              TRADEOFFS
            </span>
            <div className="space-y-3">
              {tradeoffs.map((tradeoff, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="text-blue-500 font-mono text-base select-none mt-[1px] shrink-0">—</span>
                  <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-light">
                    {tradeoff}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WHAT I BUILT Section */}
          <div className="space-y-3" id="section-what-i-built">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              WHAT I BUILT
            </span>
            <div className="space-y-3">
              {whatIBuilt.map((built, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="text-blue-500 font-mono text-base select-none mt-[1px] shrink-0">—</span>
                  <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-light">
                    {built}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* OUTCOMES Section */}
          <div className="space-y-3 border-t border-zinc-100 pt-8" id="section-outcomes">
            <span className="text-xs sm:text-sm font-mono text-[#0066cc] uppercase tracking-[0.25em] font-bold block">
              OUTCOMES
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm font-mono text-cyan-600 uppercase tracking-widest leading-relaxed">
              {outcomes.map((outcome, idx) => (
                <span key={idx} className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors">
                  <span className="text-cyan-600 font-bold shrink-0">+</span>
                  {outcome}
                </span>
              ))}
            </div>
          </div>

          {/* External Links bottom bar */}
          {(project.link || project.website) && (
            <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-zinc-100" id="project-links-bar">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded text-xs font-mono uppercase tracking-wider text-white bg-black hover:bg-zinc-900 transition-all shadow-md select-none"
                >
                  <Github size={14} /> Repository Code
                </a>
              )}
              {(project.website || project.link) && (
                <a
                  href={project.website || project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded text-xs font-mono uppercase tracking-wider text-zinc-700 bg-zinc-100 hover:bg-zinc-200 transition-all select-none"
                >
                  <Globe size={14} /> Live App Demo
                </a>
              )}
            </div>
          )}

        </div>
      </div>
    </motion.div>
  );
};
