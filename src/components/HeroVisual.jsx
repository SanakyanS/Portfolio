import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode2, Braces, GitBranch, ShieldCheck, Database, Server, Sparkles } from 'lucide-react';

const TABS = [
  { id: 'profile', label: 'profile.py', icon: FileCode2 },
  { id: 'stack', label: 'stack.json', icon: Braces },
  { id: 'flow', label: 'architecture', icon: GitBranch },
];

export default function HeroVisual() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="relative w-full">
      <div className="dev-card rounded-2xl overflow-hidden bg-[#0e0e11] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
        {/* Window Chrome + File Tabs */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.07] bg-[#131317]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>

          <div className="flex items-center gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    active ? 'text-ivory' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-editor-tab"
                      className="absolute inset-0 bg-white/[0.07] border border-white/[0.08] rounded-md"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                  <Icon size={11} className={`relative z-10 ${active ? 'text-[#c7a86b]' : ''}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editor Content */}
        <div className="p-5 min-h-[280px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.pre
                key="profile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-[12px] sm:text-[12.5px] leading-[1.75] text-zinc-300 overflow-x-auto no-scrollbar"
              >
                <code>
                  <span className="text-zinc-500"># sanakyan_s — developer snapshot</span>{'\n'}
                  <span className="text-[#c7a86b]">class</span> <span className="text-zinc-100 font-semibold">Engineer</span>:{'\n'}
                  {'  '}name = <span className="text-emerald-400">"Sanakyan S"</span>{'\n'}
                  {'  '}role = <span className="text-emerald-400">"Software Engineer – Apprentice"</span>{'\n'}
                  {'  '}company = <span className="text-emerald-400">"Fidelity Investments"</span>{'\n'}
                  {'  '}location = <span className="text-emerald-400">"Chennai, India"</span>{'\n'}
                  {'\n'}
                  {'  '}focus = [{'\n'}
                  {'    '}<span className="text-emerald-400">"Python Full Stack"</span>,{'\n'}
                  {'    '}<span className="text-emerald-400">"Angular 14 / TypeScript"</span>,{'\n'}
                  {'    '}<span className="text-emerald-400">"Generative AI &amp; RAG"</span>,{'\n'}
                  {'    '}<span className="text-emerald-400">"Computer Vision (OpenCV)"</span>,{'\n'}
                  {'  '}]{'\n'}
                  {'  '}open_to_work = <span className="text-[#c7a86b]">True</span>
                </code>
              </motion.pre>
            )}

            {activeTab === 'stack' && (
              <motion.pre
                key="stack"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-[12px] sm:text-[12.5px] leading-[1.75] text-zinc-300 overflow-x-auto no-scrollbar"
              >
                <code>
                  {'{'}{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"frontend"</span>: [<span className="text-emerald-400">"Angular 14"</span>, <span className="text-emerald-400">"TypeScript"</span>, <span className="text-emerald-400">"React"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"backend"</span>: [<span className="text-emerald-400">"Python"</span>, <span className="text-emerald-400">"Flask"</span>, <span className="text-emerald-400">"FastAPI"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"data"</span>: [<span className="text-emerald-400">"PostgreSQL"</span>, <span className="text-emerald-400">"Pandas"</span>, <span className="text-emerald-400">"Azure SQL"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"genai"</span>: [<span className="text-emerald-400">"Azure OpenAI"</span>, <span className="text-emerald-400">"LangGraph"</span>, <span className="text-emerald-400">"FAISS"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"auth"</span>: [<span className="text-emerald-400">"Azure AD / Entra ID"</span>, <span className="text-emerald-400">"MSAL"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"devops"</span>: [<span className="text-emerald-400">"Docker"</span>, <span className="text-emerald-400">"GitHub Actions"</span>, <span className="text-emerald-400">"Linux"</span>],{'\n'}
                  {'  '}<span className="text-[#c7a86b]">"degree"</span>: <span className="text-emerald-400">"B.Tech IT · 7.96 CGPA"</span>{'\n'}
                  {'}'}
                </code>
              </motion.pre>
            )}

            {activeTab === 'flow' && (
              <motion.div
                key="flow"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-3 my-auto"
              >
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#15151a] border border-white/[0.07]">
                  <div className="w-8 h-8 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] shrink-0">
                    <ShieldCheck size={15} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ivory">Angular 14 + TypeScript UI</div>
                    <div className="text-[11px] font-mono text-silver">Protected with Azure AD / Entra ID (MSAL)</div>
                  </div>
                </div>

                <div className="flex items-center justify-center text-zinc-600 font-mono text-[10px]">
                  ↓ REST / JSON
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#15151a] border border-white/[0.07]">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-200 shrink-0">
                    <Server size={15} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ivory">Python / Flask &amp; FastAPI</div>
                    <div className="text-[11px] font-mono text-silver">Pandas timeline engine &amp; prompt pipelines</div>
                  </div>
                </div>

                <div className="flex items-center justify-center text-zinc-600 font-mono text-[10px]">
                  ↓ ORM / SDK
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#15151a] border border-white/[0.07]">
                    <Database size={14} className="text-[#c7a86b] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-ivory truncate">PostgreSQL</div>
                      <div className="text-[10px] font-mono text-silver truncate">Audit Trails</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#15151a] border border-white/[0.07]">
                    <Sparkles size={14} className="text-[#c7a86b] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-ivory truncate">Azure OpenAI</div>
                      <div className="text-[10px] font-mono text-silver truncate">LLM / RAG</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Bottom Status Strip */}
          <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>UTF-8 · LF</span>
            <span className="flex items-center gap-1.5 text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              main branch
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
