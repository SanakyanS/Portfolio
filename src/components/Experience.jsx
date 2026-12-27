import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  Trophy,
  MapPin,
  Calendar,
  List,
  Columns,
} from 'lucide-react';

const ROLES = [
  {
    id: 'fidelity',
    company: 'Fidelity Investments',
    role: 'Software Engineer – Apprentice',
    period: 'Feb 2026 – Present',
    location: 'Chennai, India',
    project: 'Mainframe Tech Window Planning & Orchestration Portal',
    current: true,
    tags: ['Python', 'Flask', 'Pandas', 'PostgreSQL', 'Angular 14', 'TypeScript', 'Azure AD'],
    highlights: [
      'Build Python and Flask REST endpoints serving planning data to the Angular frontend.',
      'Write Pandas logic that rebuilds planning timelines while keeping every manual user edit.',
      'Store change history and audit trails in PostgreSQL for full traceability of planning updates.',
      'Build Angular and TypeScript screens to create, edit, and review planning timelines.',
      'Enforce role-based access at API and UI level with Azure AD / Entra ID and MSAL sign-in.',
      'Enable collaborative planning with rich-text grids, JSON persistence, and record locking.',
      'Debug defects via logs and API checks across production and non-production environments.',
      'Deliver sprint work in Agile Scrum with code reviews, design discussions, and documentation.',
    ],
  },
  {
    id: 'causeve',
    company: 'Causeve',
    role: 'Junior Software Developer Intern',
    period: 'Oct 2024 – Feb 2025',
    location: 'Chennai (Hybrid)',
    project: 'R.K. Pharma Corporate Website',
    current: false,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Agile', 'Code Reviews'],
    highlights: [
      'Designed, developed, and deployed a responsive corporate website for R.K. Pharma from requirements to go-live.',
      'Integrated third-party JavaScript libraries for rich-text editing and code syntax highlighting.',
      'Turned client requirements into new features and UI improvements across home, about, products, and blog pages.',
      'Collaborated in weekly Agile sprints and peer code reviews.',
    ],
  },
  {
    id: 'translink',
    company: 'All India Translink',
    role: 'Frontend Developer Intern',
    period: 'Feb 2024 – Apr 2024',
    location: 'Chennai (Remote)',
    project: 'Responsive Web UI Components',
    current: false,
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Git'],
    highlights: [
      'Built reusable and responsive web components with HTML, CSS, Bootstrap, and JavaScript.',
      'Resolved cross-browser compatibility issues and managed code versions with Git.',
      'Followed design guidelines to deliver consistent, mobile-friendly layouts.',
    ],
  },
];

const MILESTONES = [
  {
    period: 'Aug 2021 – May 2025',
    title: 'B.Tech, Information Technology',
    org: 'Vels Institute of Science, Technology & Advanced Studies (VISTAS)',
    meta: 'CGPA: 7.96 / 10',
    icon: GraduationCap,
  },
  {
    period: '2023',
    title: 'Hackathon Participant',
    org: 'Smart India Hackathon 2023',
    meta: 'Student Dropout Analysis',
    icon: Trophy,
  },
  {
    period: 'Jun 2020 – May 2021',
    title: 'Higher Secondary Education',
    org: "St. Paul's Mahajana Higher Secondary School",
    meta: '83.3%',
    icon: GraduationCap,
  },
];

const FULL_TIMELINE = [
  ...ROLES.map((r) => ({
    period: r.period,
    title: r.role,
    org: r.company,
    location: r.location,
    detail: r.highlights[0] + ' ' + (r.highlights[1] || ''),
    current: r.current,
    tags: r.tags.slice(0, 5),
    icon: Building2,
  })),
  {
    period: '2023',
    title: 'Hackathon Participant',
    org: 'Smart India Hackathon',
    location: 'India',
    detail:
      'Participated in SIH 2023 proposing a data-driven approach to identify student dropout patterns and support education policy decisions.',
    current: false,
    tags: ['Python', 'Data Analysis'],
    icon: Trophy,
  },
  {
    period: 'Aug 2021 – May 2025',
    title: 'B.Tech, Information Technology',
    org: 'Vels Institute of Science, Technology & Advanced Studies',
    location: 'Chennai, India',
    detail: 'Graduated with 7.96 / 10 CGPA. Completed Intelligent Helmet Detection capstone project.',
    current: false,
    tags: ['CGPA 7.96', 'IT'],
    icon: GraduationCap,
  },
  {
    period: 'Jun 2020 – May 2021',
    title: 'Higher Secondary Education',
    org: "St. Paul's Mahajana Higher Secondary School",
    location: 'India',
    detail: 'Completed Higher Secondary Education with 83.3%.',
    current: false,
    tags: ['83.3%'],
    icon: GraduationCap,
  },
];

export default function Experience() {
  const [selectedId, setSelectedId] = useState('fidelity');
  const [viewMode, setViewMode] = useState('tabs'); // 'tabs' | 'timeline'

  const activeRole = ROLES.find((r) => r.id === selectedId) || ROLES[0];

  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + View Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow-label mb-2">EXPERIENCE</span>
            <h2 className="h2-section">Work &amp; Career Timeline</h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#141418] border border-white/[0.07] self-start sm:self-auto">
            <button
              onClick={() => setViewMode('tabs')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                viewMode === 'tabs'
                  ? 'bg-[#c7a86b] text-[#09090b]'
                  : 'text-silver hover:text-white'
              }`}
            >
              <Columns size={13} />
              <span>Roles</span>
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                viewMode === 'timeline'
                  ? 'bg-[#c7a86b] text-[#09090b]'
                  : 'text-silver hover:text-white'
              }`}
            >
              <List size={13} />
              <span>Full Timeline</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'tabs' ? (
            <motion.div
              key="tabs-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {/* Side-by-side interactive role switcher */}
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                {/* Company List */}
                <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-1">
                  {ROLES.map((item) => {
                    const active = item.id === selectedId;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedId(item.id)}
                        className={`text-left shrink-0 lg:shrink px-4 py-3.5 rounded-xl border transition-all ${
                          active
                            ? 'bg-[#15151a] border-[#c7a86b]/50 text-ivory'
                            : 'bg-[#111114] border-white/[0.06] text-silver hover:border-white/[0.14] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold whitespace-nowrap">
                            {item.company}
                          </span>
                          {item.current && (
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          )}
                        </div>
                        <span className="block text-[11px] font-mono text-zinc-500 mt-1 whitespace-nowrap">
                          {item.period}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Role Details Card */}
                <div className="lg:col-span-8 dev-card rounded-2xl p-6 sm:p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRole.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-lg sm:text-xl font-semibold text-ivory">
                              {activeRole.role}
                            </h3>
                            {activeRole.current && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-[#c7a86b] font-medium">
                            {activeRole.company} · {activeRole.project}
                          </p>
                        </div>

                        <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-3 gap-y-1 text-xs font-mono text-zinc-400 shrink-0">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={12} className="text-[#c7a86b]" />
                            {activeRole.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={12} />
                            {activeRole.location}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-2.5 mb-6">
                        {activeRole.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-silver leading-relaxed"
                          >
                            <span className="text-[#c7a86b] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#c7a86b] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                        {activeRole.tags.map((tag) => (
                          <span key={tag} className="tag-standard text-[11px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Compact Education & Hackathon Strip */}
              <div className="grid md:grid-cols-3 gap-4 mt-5">
                {MILESTONES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="dev-card rounded-2xl p-5 flex items-start gap-3.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] shrink-0 mt-0.5">
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-[#c7a86b] mb-0.5">
                          {item.period}
                        </div>
                        <div className="text-sm font-semibold text-ivory leading-snug">
                          {item.title}
                        </div>
                        <div className="text-xs text-silver mt-0.5 leading-snug">
                          {item.org}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 mt-1.5">
                          {item.meta}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="timeline-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative ml-2 pl-6 sm:pl-8 space-y-4 border-l border-white/[0.1]"
            >
              {FULL_TIMELINE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title + item.org}
                    className="relative dev-card rounded-2xl p-5"
                  >
                    <span
                      className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 border-[#09090b] ${
                        item.current ? 'bg-[#c7a86b]' : 'bg-zinc-600'
                      }`}
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div className="flex items-center gap-2">
                        <Icon size={14} className="text-[#c7a86b]" />
                        <h3 className="text-base font-semibold text-ivory">
                          {item.title}
                        </h3>
                        <span className="text-xs text-silver">· {item.org}</span>
                      </div>
                      <span className="text-[11px] font-mono text-[#c7a86b]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-silver leading-relaxed mb-3">
                      {item.detail}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag-standard text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
