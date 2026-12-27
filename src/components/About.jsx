import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Languages,
  Layers,
  Sparkles,
  Cloud,
} from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const STATS = [
  { label: 'Experience', value: 1, suffix: '+ Yr' },
  { label: 'Eng. Roles', value: 3, suffix: '' },
  { label: 'AI / ML Builds', value: 3, suffix: '' },
  { label: 'B.Tech CGPA', value: 7.96, decimals: 2, suffix: '' },
];

const PILLARS = [
  {
    icon: Layers,
    title: 'Full-Stack Enterprise',
    desc: 'Flask & FastAPI REST backends, Pandas data pipelines, PostgreSQL models, and Angular 14 / TypeScript UIs.',
    tags: ['Python', 'Flask', 'Angular 14', 'PostgreSQL'],
  },
  {
    icon: Sparkles,
    title: 'Generative AI & CV',
    desc: 'LLM apps with Azure OpenAI & AI Foundry SDK, structured prompt engineering, RAG basics, and OpenCV pipelines.',
    tags: ['Azure OpenAI', 'LangGraph', 'FAISS', 'OpenCV'],
  },
  {
    icon: Cloud,
    title: 'Security & Delivery',
    desc: 'Azure AD / Entra ID auth with MSAL, RBAC enforcement, Docker, CI/CD, and Agile Scrum engineering workflows.',
    tags: ['Entra ID', 'Docker', 'GitHub Actions', 'Mainframe'],
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow-label mb-2">ABOUT</span>
            <h2 className="h2-section">Snapshot &amp; Focus</h2>
          </div>
          <p className="text-xs font-mono text-silver">
            B.Tech IT · VISTAS · 2021–2025
          </p>
        </div>

        {/* Bento Grid — scannable in seconds, not an essay */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 dev-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-base sm:text-lg text-ivory leading-relaxed font-medium">
                I build reliable enterprise web applications by day and explore practical Generative AI &amp; computer vision projects alongside.
              </p>
              <p className="text-sm text-silver leading-relaxed">
                With 1+ year across Fidelity Investments and two software internships, I work end-to-end across backend REST APIs, database modeling, authentication, and responsive frontends — backed by solid fundamentals in data structures, OOP, system design, and Agile delivery.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/[0.07]">
              <div className="flex items-start gap-2">
                <Briefcase size={14} className="text-[#c7a86b] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Current</div>
                  <div className="text-xs text-ivory font-medium">Fidelity</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <GraduationCap size={14} className="text-[#c7a86b] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Degree</div>
                  <div className="text-xs text-ivory font-medium">B.Tech IT</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-[#c7a86b] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Base</div>
                  <div className="text-xs text-ivory font-medium">Chennai, IN</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Languages size={14} className="text-[#c7a86b] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Spoken</div>
                  <div className="text-xs text-ivory font-medium">English, Tamil</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compact 2x2 Impact Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-4 grid grid-cols-2 gap-3"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="dev-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  {stat.label}
                </span>
                <div className="text-2xl sm:text-3xl font-bold text-ivory tracking-tight mt-3">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* 3 Focus Pillar Cards */}
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: 0.08 + idx * 0.05 }}
                className="lg:col-span-4 dev-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] mb-3.5">
                    <Icon size={16} />
                  </div>
                  <h3 className="text-base font-semibold text-ivory mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-silver leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag-standard text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
