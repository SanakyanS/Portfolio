import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

const SKILL_DOMAINS = [
  {
    id: 'languages',
    category: 'Languages & Frontend',
    skills: [
      { name: 'Python', level: null },
      { name: 'TypeScript', level: 'Working Knowledge' },
      { name: 'JavaScript', level: 'Working Knowledge' },
      { name: 'SQL', level: 'Working Knowledge' },
      { name: 'Angular 14', level: 'Working Knowledge' },
      { name: 'React.js', level: 'Learning' },
      { name: 'HTML5 / CSS3', level: null },
      { name: 'Bootstrap', level: 'Working Knowledge' },
      { name: 'Java', level: 'Basics' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Data',
    skills: [
      { name: 'Flask', level: null },
      { name: 'FastAPI', level: null },
      { name: 'REST APIs', level: 'Working Knowledge' },
      { name: 'Pandas', level: 'Working Knowledge' },
      { name: 'PostgreSQL', level: 'Working Knowledge' },
      { name: 'Azure SQL', level: null },
      { name: 'Node.js', level: 'Basics' },
      { name: 'Express.js', level: null },
    ],
  },
  {
    id: 'genai',
    category: 'AI, GenAI & ML',
    skills: [
      { name: 'LLMs & Prompt Eng.', level: null },
      { name: 'Azure OpenAI', level: null },
      { name: 'Azure AI Foundry SDK', level: null },
      { name: 'RAG', level: 'Basics' },
      { name: 'LangGraph', level: null },
      { name: 'FAISS & BM25 Search', level: null },
      { name: 'Vector Embeddings', level: null },
      { name: 'Machine Learning', level: 'Working Knowledge' },
      { name: 'Computer Vision', level: 'Working Knowledge' },
      { name: 'OpenCV', level: 'Working Knowledge' },
      { name: 'Scikit-learn & NumPy', level: null },
      { name: 'NLP Fundamentals', level: null },
      { name: 'Agentic AI', level: 'Learning' },
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud, Auth & DevOps',
    skills: [
      { name: 'Microsoft Azure', level: 'Basics' },
      { name: 'Azure App Service', level: null },
      { name: 'Azure AD / Entra ID', level: null },
      { name: 'MSAL', level: null },
      { name: 'AWS', level: 'Learning' },
      { name: 'Docker', level: 'Working Knowledge' },
      { name: 'Kubernetes', level: null },
      { name: 'Jenkins', level: 'Basics' },
      { name: 'GitHub Actions', level: null },
      { name: 'Linux', level: 'Working Knowledge' },
    ],
  },
  {
    id: 'mainframe',
    category: 'Mainframe Systems',
    skills: [
      { name: 'SDSF', level: 'Working Knowledge' },
      { name: 'ISPF', level: 'Working Knowledge' },
      { name: 'HMC', level: 'Working Knowledge' },
      { name: 'CICS', level: 'Working Knowledge' },
      { name: 'TSO', level: 'Working Knowledge' },
      { name: 'JCL', level: 'Basics' },
      { name: 'VSAM', level: 'Basics' },
    ],
  },
  {
    id: 'practices',
    category: 'Core CS & Engineering',
    skills: [
      { name: 'Git / GitHub', level: 'Working Knowledge' },
      { name: 'Agile / Scrum', level: 'Working Knowledge' },
      { name: 'SDLC', level: 'Working Knowledge' },
      { name: 'Code Reviews', level: 'Working Knowledge' },
      { name: 'DSA', level: 'Basics' },
      { name: 'OOP', level: null },
      { name: 'System Design', level: null },
      { name: 'Microservices', level: null },
      { name: 'VS Code', level: null },
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages & UI' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'genai', label: 'AI & ML' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'mainframe', label: 'Mainframe' },
  { id: 'practices', label: 'Core CS & Tools' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleDomains = SKILL_DOMAINS.filter((domain) => {
    if (activeFilter !== 'all' && domain.id !== activeFilter) return false;
    if (!normalizedQuery) return true;
    return (
      domain.category.toLowerCase().includes(normalizedQuery) ||
      domain.skills.some((s) => s.name.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow-label mb-2">TECH STACK</span>
            <h2 className="h2-section">Skills &amp; Tools</h2>
          </div>

          <div className="relative w-full md:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, Docker, RAG..."
              aria-label="Search skills"
              className="w-full bg-[#141418] text-xs font-mono text-ivory pl-9 pr-8 py-2 rounded-lg border border-white/[0.08] focus:border-[#c7a86b]/60 focus:outline-none placeholder:text-zinc-500 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 mb-7">
          {CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#09090b]'
                    : 'text-silver hover:text-white bg-[#141418] border border-white/[0.07]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="absolute inset-0 bg-[#c7a86b] rounded-lg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Skill Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleDomains.map((domain) => (
              <motion.div
                key={domain.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="dev-card rounded-2xl p-5 flex flex-col"
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.07]">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-ivory">
                    {domain.category}
                  </h3>
                  <span className="text-[10px] font-mono text-[#c7a86b]">
                    {domain.skills.length}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {domain.skills.map((skill) => {
                    const isMatch =
                      normalizedQuery &&
                      skill.name.toLowerCase().includes(normalizedQuery);
                    return (
                      <li
                        key={skill.name}
                        className={`flex items-center justify-between gap-2 text-[13px] py-1 px-1.5 rounded-md transition-colors ${
                          isMatch ? 'bg-[#c7a86b]/[0.1]' : 'hover:bg-white/[0.025]'
                        }`}
                      >
                        <span className={isMatch ? 'text-white font-medium' : 'text-zinc-300'}>
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span
                            className={
                              skill.level === 'Working Knowledge'
                                ? 'tag-working-knowledge'
                                : 'tag-muted'
                            }
                          >
                            {skill.level}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleDomains.length === 0 && (
          <div className="text-center py-10 text-sm text-silver font-mono">
            No skills match "{query}".
          </div>
        )}
      </div>
    </section>
  );
}
