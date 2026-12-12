import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Plus,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECT_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ALIAS = {
  'Data & SQL': 'Data Science & Analytics',
  'AI & ML': 'AI & Machine Learning',
  'Electronics & Hardware': 'Electronics & Embedded Systems',
};

function normalizeProjectCategory(cat) {
  return CATEGORY_ALIAS[cat] || cat || 'AI & Machine Learning';
}

function matchesProjectCategory(project, filter) {
  if (filter === 'All') return true;
  const primary = normalizeProjectCategory(project.category);
  if (primary === filter) return true;
  return (
    Array.isArray(project.relatedCategories) &&
    project.relatedCategories.includes(filter)
  );
}

function ProjectWorkflowDiagram({ project }) {
  const nodes =
    Array.isArray(project.workflowNodes) && project.workflowNodes.length > 0
      ? project.workflowNodes
      : [
          'Input / Source Data',
          project.technologies?.[0] || 'Core Processing',
          project.approach ? 'Engineering Logic' : 'Model / Circuit Layer',
          'Verified Output',
        ];

  return (
    <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#070707] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-3.5">
        <Workflow className="h-3.5 w-3.5" />
        <span>Architecture &amp; Workflow Diagram</span>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        {nodes.map((node, i) => (
          <div
            key={`${node}-${i}`}
            className="flex-1 flex flex-col sm:flex-row items-center gap-2.5 min-w-0"
          >
            <div className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#101010]/95 px-3 py-2.5 text-center sm:text-left">
              <span className="block text-[9px] font-mono text-[#D4AF37] uppercase tracking-wider">
                Stage 0{i + 1}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-[#F5F5F5] leading-snug">
                {node}
              </p>
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#D4AF37] rotate-90 sm:rotate-0"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisualPreview({ type, title }) {
  return (
    <div className="relative h-48 w-full overflow-hidden bg-[#080808] border-b border-[#D4AF37]/20">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.16) 0%, rgba(16,16,16,0.45) 55%, rgba(5,5,5,0.98) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <svg
        viewBox="0 0 400 200"
        className="relative z-10 h-full w-full"
        role="img"
        aria-label={`${title} architecture preview`}
      >
        <defs>
          <linearGradient id={`gold-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="50%" stopColor="#F5D76E" />
            <stop offset="100%" stopColor="#9A7B2C" />
          </linearGradient>
        </defs>

        {type === 'circuit' && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2">
            <path d="M40 100 H115 L135 75 H195 M115 100 L135 125 H210" opacity="0.85" />
            <path d="M250 100 H360 M210 55 V145" opacity="0.7" />
            <rect x="170" y="60" width="80" height="80" rx="14" fill="rgba(212,175,55,0.12)" />
            <circle cx="210" cy="100" r="18" fill="rgba(245,215,110,0.18)" />
            <circle cx="40" cy="100" r="5" fill="#F5D76E" />
            <circle cx="360" cy="100" r="5" fill="#FFF0B3" />
          </g>
        )}

        {type === 'analytics' && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2.2">
            <path d="M48 158 H352 M48 36 V158" strokeOpacity="0.45" />
            <rect x="78" y="114" width="28" height="44" rx="4" fill="rgba(212,175,55,0.18)" />
            <rect x="128" y="92" width="28" height="66" rx="4" fill="rgba(212,175,55,0.24)" />
            <rect x="178" y="74" width="28" height="84" rx="4" fill="rgba(230,199,106,0.28)" />
            <rect x="228" y="56" width="28" height="102" rx="4" fill="rgba(245,215,110,0.34)" />
            <rect x="278" y="44" width="28" height="114" rx="4" fill="rgba(255,240,179,0.38)" />
            <path d="M78 120 C135 106, 195 72, 306 40" stroke="#F5D76E" strokeWidth="2.5" />
          </g>
        )}

        {type === 'nlp' && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2">
            <rect x="52" y="50" width="94" height="32" rx="8" fill="rgba(212,175,55,0.12)" />
            <rect x="52" y="118" width="94" height="32" rx="8" fill="rgba(212,175,55,0.12)" />
            <circle cx="220" cy="100" r="34" fill="rgba(245,215,110,0.16)" />
            <rect x="284" y="80" width="74" height="40" rx="10" fill="rgba(212,175,55,0.18)" />
            <path d="M146 66 L188 90 M146 134 L188 110 M254 100 H284" />
          </g>
        )}

        {type === 'rag' && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2">
            <rect x="44" y="60" width="66" height="80" rx="10" fill="rgba(212,175,55,0.12)" />
            <polygon points="188,54 232,78 232,124 188,148 144,124 144,78" fill="rgba(245,215,110,0.15)" />
            <rect x="274" y="68" width="84" height="64" rx="14" fill="rgba(212,175,55,0.18)" />
            <path d="M110 100 H144 M232 100 H274" />
            <circle cx="188" cy="100" r="12" fill="#F5D76E" fillOpacity="0.55" />
          </g>
        )}

        {type === 'iot' && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2">
            <circle cx="200" cy="96" r="22" fill="rgba(212,175,55,0.22)" />
            <circle cx="200" cy="96" r="46" strokeDasharray="6 6" opacity="0.75" />
            <circle cx="200" cy="96" r="72" strokeDasharray="4 8" opacity="0.5" />
            <path d="M55 150 Q110 128 165 150 T275 150 T350 150" stroke="#F5D76E" strokeWidth="2.4" />
          </g>
        )}

        {(type === 'nexora' || !['circuit', 'analytics', 'nlp', 'rag', 'iot'].includes(type)) && (
          <g fill="none" stroke={`url(#gold-${type})`} strokeWidth="2">
            <circle cx="200" cy="100" r="54" opacity="0.55" />
            <circle cx="200" cy="100" r="34" strokeDasharray="5 5" opacity="0.8" />
            <circle cx="200" cy="100" r="15" fill="rgba(245,215,110,0.3)" />
            <path d="M90 100 H144 M256 100 H310 M200 24 V46 M200 154 V176" />
          </g>
        )}
      </svg>
    </div>
  );
}

function InteractiveProjectDemo({ project }) {
  const [sensorLevel, setSensorLevel] = useState(48);

  if (project.id === 'ultrasonic-flood-prevention') {
    const status =
      sensorLevel >= 80
        ? { label: 'ALERT TRIGGERED', color: 'text-rose-400 border-rose-400/40 bg-rose-500/10' }
        : sensorLevel >= 55
        ? { label: 'WATCH LEVEL', color: 'text-amber-300 border-amber-400/40 bg-amber-500/10' }
        : { label: 'NORMAL LEVEL', color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10' };

    return (
      <div className="mt-5 rounded-2xl border border-[#D4AF37]/25 bg-[#0A0A0A] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#E6C76A]">
            Interactive Ultrasonic Threshold Simulator
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${status.color}`}>
            {status.label} ({sensorLevel}%)
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={sensorLevel}
          onChange={(e) => setSensorLevel(Number(e.target.value))}
          aria-label="Simulated water level percentage"
          className="w-full accent-[#D4AF37] cursor-pointer"
        />
      </div>
    );
  }

  return null;
}

function CaseStudyCard({ project, index, isAdmin, onInspect, onOpenManager }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [expanded, setExpanded] = useState(false);

  const handleMouseMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      className="group relative luxury-glass-strong rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D4AF37]/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212,175,55,0.11), transparent 65%)`,
        }}
      />

      <div>
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="w-full text-left cursor-pointer relative block"
        >
          {project.imageUrl ? (
            <div className="relative h-48 w-full overflow-hidden border-b border-[#D4AF37]/20 bg-[#080808]">
              <img
                src={project.imageUrl}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ) : (
            <ProjectVisualPreview
              type={project.visualType}
              title={project.title}
            />
          )}

          <span className="absolute top-3.5 left-3.5 z-20 rounded-full border border-[#D4AF37]/40 bg-[#050505]/90 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-[#F5D76E]">
            {normalizeProjectCategory(project.category)}
          </span>
        </button>

        <div className="p-6 relative z-30">
          <h3 className="font-display text-xl font-bold text-[#F5F5F5] group-hover:text-[#F5D76E] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#A0A0A0] leading-relaxed">
            {project.description}
          </p>

          {/* Expandable Inline Case Study */}
          {(project.problem || project.approach || project.objective) && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C76A] hover:text-white transition-colors cursor-pointer"
              >
                <span>{expanded ? 'Hide Case Study' : 'Read Case Study'}</span>
                {expanded ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2.5 rounded-xl border border-[#D4AF37]/20 bg-[#080808]/90 p-3.5 text-xs">
                      {project.problem && (
                        <div>
                          <span className="font-mono uppercase text-[10px] text-[#D4AF37]">
                            Problem:
                          </span>
                          <p className="text-[#A0A0A0] mt-0.5">{project.problem}</p>
                        </div>
                      )}
                      {project.objective && (
                        <div>
                          <span className="font-mono uppercase text-[10px] text-[#D4AF37]">
                            Objective:
                          </span>
                          <p className="text-[#A0A0A0] mt-0.5">{project.objective}</p>
                        </div>
                      )}
                      {project.approach && (
                        <div>
                          <span className="font-mono uppercase text-[10px] text-[#D4AF37]">
                            Approach:
                          </span>
                          <p className="text-[#A0A0A0] mt-0.5">{project.approach}</p>
                        </div>
                      )}
                      {project.documentedOutcome && (
                        <div>
                          <span className="font-mono uppercase text-[10px] text-[#F5D76E]">
                            Documented Scope:
                          </span>
                          <p className="text-[#F5F5F5] mt-0.5">
                            {project.documentedOutcome}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#D4AF37]/20 bg-[#101010] px-2.5 py-1 text-[11px] font-medium text-[#E6C76A]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-3 relative z-30">
        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#101010] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-[#F5D76E] transition-all"
            >
              <Github className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>GitHub</span>
            </a>
          ) : (
            isAdmin && (
              <button
                type="button"
                onClick={() => onOpenManager('projects')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/25 bg-[#101010] px-3.5 py-1.5 text-xs font-medium text-[#A0A0A0] hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
              >
                <Github className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Link Repo</span>
              </button>
            )
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] px-3.5 py-1.5 text-xs font-bold text-[#050505]"
            >
              <span>Live</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#E6C76A] hover:text-white transition-colors cursor-pointer"
        >
          <span>Full Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({
  projects,
  isAdmin,
  onOpenManager,
  externalProjectToInspect,
  onClearExternalInspect,
}) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showAllArchive, setShowAllArchive] = useState(false);

  useEffect(() => {
    if (externalProjectToInspect) {
      setSelectedProject(externalProjectToInspect);
      onClearExternalInspect?.();
    }
  }, [externalProjectToInspect, onClearExternalInspect]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const filteredProjects = projects.filter((p) =>
    matchesProjectCategory(p, categoryFilter)
  );

  const featuredProjects = filteredProjects.filter((p) => p.featured !== false);
  const archiveProjects = filteredProjects.filter((p) => p.featured === false);

  return (
    <section
      id="projects"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="06"
          eyebrow="Projects"
          title="Engineering"
          accent="Case Studies"
          subtitle="Flagship builds examined through problem statements, engineering objectives, approaches, and documented scope."
          rightSlot={
            isAdmin ? (
              <button
                type="button"
                onClick={() => onOpenManager('projects')}
                className="inline-flex items-center gap-2 rounded-full editorial-panel px-4 py-2.5 text-xs font-semibold text-[#E6C76A] hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#D4AF37]" />
                <span>Manage / Add Project</span>
              </button>
            ) : null
          }
        />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="flex flex-wrap gap-2 mb-10"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            const catCount = projects.filter((p) =>
              matchesProjectCategory(p, cat)
            ).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold shadow-[0_0_18px_rgba(212,175,55,0.28)]'
                    : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {cat} ({catCount})
              </button>
            );
          })}
        </div>

        {/* Flagship Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProjects.map((project, index) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              index={index}
              isAdmin={isAdmin}
              onInspect={setSelectedProject}
              onOpenManager={onOpenManager}
            />
          ))}
        </div>

        {/* Expandable Additional Projects Index (Prevents Page Fatigue) */}
        {archiveProjects.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-8">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#D4AF37]" />
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                  Additional Engineering &amp; Analytics Projects{' '}
                  <span className="text-[#F5D76E]">
                    ({archiveProjects.length})
                  </span>
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowAllArchive((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-4 py-2 text-xs font-semibold text-[#F5D76E] hover:border-[#F5D76E] transition-all cursor-pointer"
              >
                <span>{showAllArchive ? 'Collapse Index' : 'Explore All'}</span>
                {showAllArchive ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {showAllArchive ? (
              <div className="mt-7 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {archiveProjects.map((project, index) => (
                  <CaseStudyCard
                    key={project.id}
                    project={project}
                    index={index}
                    isAdmin={isAdmin}
                    onInspect={setSelectedProject}
                    onOpenManager={onOpenManager}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {archiveProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group text-left rounded-2xl border border-[#D4AF37]/20 bg-[#0A0A0A]/85 p-4 hover:border-[#D4AF37]/55 transition-all flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase text-[#D4AF37]">
                        {normalizeProjectCategory(project.category)}
                      </span>
                      <p className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#F5D76E] truncate mt-0.5">
                        {project.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A0A0] group-hover:text-[#F5D76E]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Full Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto luxury-glass-strong rounded-3xl"
            >
              <div className="relative">
                {selectedProject.imageUrl ? (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <ProjectVisualPreview
                    type={selectedProject.visualType}
                    title={selectedProject.title}
                  />
                )}
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 border border-[#D4AF37]/40 text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-3 py-1 text-xs font-medium text-[#F5D76E]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{normalizeProjectCategory(selectedProject.category)}</span>
                  </div>
                  {selectedProject.relatedCategories?.map((rel) => (
                    <span
                      key={rel}
                      className="rounded-full border border-[#D4AF37]/20 bg-[#101010] px-2.5 py-1 text-[11px] text-[#E6C76A]"
                    >
                      {rel}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F5]">
                  {selectedProject.title}
                </h3>
                <div className="mt-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                    Project Overview
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Structured Case Study Grid */}
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  {selectedProject.problem && (
                    <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080808] p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                        Problem Statement
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                        {selectedProject.problem}
                      </p>
                    </div>
                  )}
                  {selectedProject.objective && (
                    <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080808] p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                        Proposed Solution &amp; Objective
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                        {selectedProject.objective}
                      </p>
                    </div>
                  )}
                  {selectedProject.approach && (
                    <div className="sm:col-span-2 rounded-xl border border-[#D4AF37]/20 bg-[#080808] p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                        Engineering Approach
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                        {selectedProject.approach}
                      </p>
                    </div>
                  )}
                  {selectedProject.documentedOutcome && (
                    <div className="sm:col-span-2 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#F5D76E]">
                        Documented Scope
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#F5F5F5]">
                        {selectedProject.documentedOutcome}
                      </p>
                    </div>
                  )}
                </div>

                {/* Architecture & Workflow Diagram */}
                <ProjectWorkflowDiagram project={selectedProject} />

                {/* Key Implementation Details */}
                {Array.isArray(selectedProject.implementationDetails) &&
                  selectedProject.implementationDetails.length > 0 && (
                    <div className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#080808]/95 p-4 sm:p-5">
                      <p className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>Key Implementation Details</span>
                      </p>
                      <ul className="space-y-2">
                        {selectedProject.implementationDetails.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                <InteractiveProjectDemo project={selectedProject} />

                <div className="mt-6">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] mb-2">
                    Technologies Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#D4AF37]/25 bg-[#101010] px-3 py-1 text-xs font-medium text-[#E6C76A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-4 py-2 text-xs font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>View on GitHub</span>
                      </a>
                    ) : isAdmin ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProject(null);
                          onOpenManager('projects');
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-4 py-2 text-xs font-semibold text-[#E6C76A] hover:border-[#F5D76E] cursor-pointer"
                      >
                        <Github className="h-4 w-4" />
                        <span>Attach Repository URL</span>
                      </button>
                    ) : (
                      <a
                        href="https://github.com/aktharahmadhu-wq"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#101010] px-4 py-2 text-xs font-medium text-[#A0A0A0] hover:border-[#D4AF37]/60 hover:text-[#F5D76E] transition-colors"
                      >
                        <Github className="h-4 w-4 text-[#D4AF37]" />
                        <span>Browse GitHub Profile</span>
                      </a>
                    )}
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] px-4 py-2 text-xs font-bold text-[#050505]"
                      >
                        <span>Open Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="text-xs text-[#A0A0A0] hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
