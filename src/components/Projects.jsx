import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  Sparkles,
  BrainCircuit,
  Camera,
  LayoutGrid,
  BarChart3,
  Lock,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'azure-llm-app',
    group: 'genai',
    badge: 'New · GenAI',
    title: 'LLM Application — Azure AI Foundry SDK',
    subtitle: 'Python · Azure OpenAI · Prompt Engineering',
    summary:
      'Interactive LLM application built with the Azure AI Foundry SDK connected to Azure OpenAI models, engineered with structured prompts and conversation context.',
    problem:
      'Raw LLM outputs vary widely in tone, depth, and format unless conversation state and system instructions are carefully controlled.',
    approach:
      'Connected Python application code to Azure OpenAI models via the Azure AI Foundry SDK, designing reusable system prompts and conversation context patterns to return consistent, structured answers.',
    features: [
      'Integration with Azure OpenAI models through the Azure AI Foundry SDK',
      'Structured system prompts tailored for consistent, readable responses',
      'Multi-turn conversation context handling in Python',
      'Clean input/output formatting layer ready for web or chat interfaces',
    ],
    contribution:
      'Built the Python SDK integration, authored the prompt templates, and handled context structuring for reliable responses.',
    tags: ['Python', 'Azure AI Foundry SDK', 'Azure OpenAI', 'Prompt Engineering', 'LLMs'],
    icon: Sparkles,
    previewLines: [
      { left: 'sdk', right: 'Azure AI Foundry' },
      { left: 'model', right: 'Azure OpenAI' },
      { left: 'output', right: 'Structured JSON / Text' },
    ],
  },
  {
    id: 'ai-doctor-bot',
    group: 'genai',
    badge: 'GenAI Assistant',
    title: 'AI Doctor Bot Assistant',
    subtitle: 'Python · LLMs · Safety Guardrails',
    summary:
      'Interactive LLM-based medical information assistant with engineered system prompts and guardrails that refer users to real doctors in emergencies.',
    problem:
      'Online health queries often surface unreliable or alarming advice. An AI assistant needs clear medical framing and strict safety boundaries.',
    approach:
      'Built a Python pipeline that structures user queries and processes LLM responses with specialized system prompts, context-setting techniques, and explicit guardrails for edge cases and emergencies.',
    features: [
      'Specialized system prompts for safe, structured health information',
      'Python input structuring and response processing pipeline',
      'Guardrails handling ambiguous inputs and emergency edge cases',
      'Clear advisory handoff instructing users to consult medical professionals',
    ],
    contribution:
      'Designed the complete prompt engineering architecture, built the Python processing layer, and refined safety guardrails.',
    tags: ['Python', 'LLMs', 'Prompt Engineering', 'Generative AI', 'Safety Guardrails'],
    icon: BrainCircuit,
    previewLines: [
      { left: 'input', right: 'Structured Query' },
      { left: 'guardrail', right: 'Edge-Case Filter' },
      { left: 'emergency', right: '→ Consult Doctor' },
    ],
  },
  {
    id: 'mainframe-portal',
    group: 'fullstack',
    badge: 'Enterprise App',
    title: 'Mainframe Tech Window Planning Portal',
    subtitle: 'Fidelity Investments · Python Full Stack',
    summary:
      'Enterprise planning & orchestration portal with spreadsheet-style scheduling grids, a Pandas timeline rebuild engine, PostgreSQL audit history, and Azure AD sign-in.',
    problem:
      'Coordinating mainframe change and migration windows across engineering teams requires collaborative planning without losing manual edits or audit history.',
    approach:
      'Contributed across the Angular 14/TypeScript frontend and Python/Flask REST backend, writing Pandas timeline rebuild logic that preserves every manual edit and stores change history in PostgreSQL behind Azure AD / Entra ID RBAC.',
    features: [
      'Collaborative spreadsheet-style grids with rich-text formatting and record locking',
      'Python/Pandas timeline rebuild engine that preserves manual user edits',
      'Full change history and audit trails persisted in PostgreSQL',
      'Role-based access control at API & UI level using Azure AD / Entra ID and MSAL',
    ],
    contribution:
      'Built Angular UI screens, Flask REST endpoints, Pandas rebuild logic, and Entra ID / MSAL authentication integration.',
    tags: ['Angular 14', 'TypeScript', 'Python', 'Flask', 'Pandas', 'PostgreSQL', 'Azure AD'],
    icon: LayoutGrid,
    confidential: 'Internal enterprise application at Fidelity Investments — shared at a high level without proprietary details.',
    previewLines: [
      { left: 'frontend', right: 'Angular 14 + TS' },
      { left: 'engine', right: 'Flask + Pandas' },
      { left: 'security', right: 'Entra ID / MSAL' },
    ],
  },
  {
    id: 'helmet-detection',
    group: 'vision',
    badge: 'Computer Vision',
    title: 'Intelligent Helmet Detection for Bike Safety',
    subtitle: 'Python · OpenCV · Machine Learning',
    summary:
      'Real-time computer vision system that classifies riders as helmeted or non-helmeted from live camera input, designed to integrate with a bike speedometer.',
    problem:
      'Manual traffic enforcement cannot monitor every motorcycle rider for helmet compliance consistently.',
    approach:
      'Developed a Python & OpenCV pipeline performing real-time video-frame preprocessing and binary classification to distinguish helmeted from non-helmeted riders, exploring neural-network approaches and speedometer safety integration.',
    features: [
      'Real-time camera video-frame ingestion and OpenCV preprocessing',
      'Binary classifier distinguishing helmeted vs. non-helmeted riders',
      'Explored neural-network approaches to improve detection quality',
      'Speedometer integration concept to trigger safety-related actions',
    ],
    contribution:
      'Implemented the OpenCV preprocessing pipeline, classification workflow, model evaluation, and safety interlock concept.',
    tags: ['Python', 'OpenCV', 'Machine Learning', 'Computer Vision', 'Model Evaluation'],
    icon: Camera,
    previewLines: [
      { left: 'stream', right: 'Live Camera Input' },
      { left: 'pipeline', right: 'OpenCV Preprocess' },
      { left: 'target', right: 'Speedometer Interlock' },
    ],
  },
];

const SIH_PROJECT = {
  id: 'student-dropout-analysis',
  group: 'vision',
  badge: 'SIH 2023 · Participant',
  title: 'Student Dropout Analysis — Smart India Hackathon 2023',
  subtitle: 'Data Analysis · Education Policy Concept',
  summary:
    'Proposed a data-driven approach to identify patterns and key factors behind student dropout, framing actionable insights to support education policy decisions.',
  problem:
    'Colleges often identify at-risk students only after attrition has occurred, leaving little time for proactive counseling.',
  approach:
    'Proposed analyzing academic records, attendance patterns, and socio-demographic factors to spot early dropout indicators and support policy planning.',
  features: [
    'Identified key factors correlating with higher-education student dropout',
    'Structured a data-driven early warning concept for administrators',
    'Framed analytical insights to support education policy decisions',
  ],
  contribution:
    'Participated in Smart India Hackathon 2023, researching attrition factors and co-developing the analytical concept.',
  tags: ['Python', 'Data Analysis', 'Feature Engineering'],
  icon: BarChart3,
};

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai', label: 'GenAI & LLMs' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'vision', label: 'CV & Data' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const visibleMain =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.group === filter);
  const showSIH = filter === 'all' || filter === 'vision';

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="eyebrow-label mb-2">PROJECTS</span>
            <h2 className="h2-section">Selected Work</h2>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? 'text-[#09090b]' : 'text-silver hover:text-white bg-[#141418] border border-white/[0.07]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 bg-[#c7a86b] rounded-lg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column App Card Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleMain.map((project, idx) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  className="dev-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer group hover:-translate-y-0.5"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] shrink-0">
                          <Icon size={17} />
                        </div>
                        <span className="text-[11px] font-mono text-[#c7a86b] px-2.5 py-0.5 rounded-full bg-[#c7a86b]/[0.08] border border-[#c7a86b]/20">
                          {project.badge}
                        </span>
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="text-zinc-500 group-hover:text-[#c7a86b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-lg font-semibold text-ivory group-hover:text-white tracking-tight mb-1">
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-500 mb-3">
                      {project.subtitle}
                    </p>

                    {/* Short Crisp Summary */}
                    <p className="text-sm text-silver leading-relaxed mb-4">
                      {project.summary}
                    </p>

                    {/* Mini Technical Preview Box */}
                    <div className="rounded-xl bg-[#0b0b0e] border border-white/[0.06] divide-y divide-white/[0.05] text-[11px] font-mono mb-4">
                      {project.previewLines.map((line) => (
                        <div
                          key={line.left}
                          className="flex items-center justify-between px-3 py-2 gap-2"
                        >
                          <span className="text-zinc-500">{line.left}</span>
                          <span className="text-zinc-200 truncate">{line.right}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Tags + CTA */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="tag-standard text-[10px]">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="tag-muted text-[10px]">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                      <span className="text-[#c7a86b] group-hover:text-[#e0c488] transition-colors">
                        Inspect details →
                      </span>
                      {project.confidential && (
                        <span className="inline-flex items-center gap-1 text-zinc-500 text-[10px]">
                          <Lock size={10} />
                          Internal App
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Compact Horizontal Card for SIH 2023 */}
        <AnimatePresence>
          {showSIH && (
            <motion.article
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(SIH_PROJECT)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(SIH_PROJECT);
                }
              }}
              className="mt-4 dev-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[#c7a86b] shrink-0">
                  <BarChart3 size={17} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <h3 className="text-sm sm:text-base font-semibold text-ivory group-hover:text-white">
                      {SIH_PROJECT.title}
                    </h3>
                    <span className="text-[10px] font-mono text-silver px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]">
                      {SIH_PROJECT.badge}
                    </span>
                  </div>
                  <p className="text-xs text-silver leading-relaxed max-w-2xl">
                    {SIH_PROJECT.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-[#c7a86b] pl-12 sm:pl-0">
                <span>View</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#111114] border border-white/[0.1] p-6 sm:p-7 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08] mb-5">
                <div>
                  <span className="text-[11px] font-mono text-[#c7a86b] block mb-1">
                    {selected.badge} · {selected.subtitle}
                  </span>
                  <h3 id="modal-project-title" className="text-lg sm:text-xl font-semibold text-ivory">
                    {selected.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg text-silver hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-5 text-sm text-silver leading-relaxed">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#0b0b0e] border border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Problem
                    </h4>
                    <p className="text-xs sm:text-[13px] leading-relaxed">{selected.problem}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0b0b0e] border border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#c7a86b] mb-1.5">
                      Approach
                    </h4>
                    <p className="text-xs sm:text-[13px] leading-relaxed">{selected.approach}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-ivory mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selected.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2 size={14} className="text-[#c7a86b] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-ivory mb-1.5">
                    My Contribution
                  </h4>
                  <p className="text-xs sm:text-sm">{selected.contribution}</p>
                </div>

                {selected.confidential && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-[#c7a86b]/[0.06] border border-[#c7a86b]/20 text-xs text-zinc-300">
                    <ShieldAlert size={14} className="text-[#c7a86b] shrink-0 mt-0.5" />
                    <span>{selected.confidential}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selected.tags.map((t) => (
                    <span key={t} className="tag-standard">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="btn-outline-dev text-xs py-2 px-4"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
