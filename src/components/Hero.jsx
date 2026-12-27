import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import HeroVisual from './HeroVisual';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Subtle developer dot grid */}
      <div className="absolute inset-0 hero-dot-grid pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-[#c7a86b]/[0.06] blur-[120px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clear, direct developer intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Status chip */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/[0.09] text-xs font-mono text-zinc-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Open to Software Engineering &amp; AI/ML roles</span>
            </div>

            <h1 className="h1-hero mb-3">
              Sanakyan S
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#c7a86b] mb-5 tracking-tight">
              Software Engineer · Python Full Stack &amp; Generative AI
            </p>

            <p className="text-sm sm:text-base text-silver leading-relaxed max-w-xl mb-8">
              Currently at <span className="text-ivory font-medium">Fidelity Investments</span> building enterprise planning portals with{' '}
              <span className="text-zinc-200">Python, Flask, Pandas, PostgreSQL</span> and{' '}
              <span className="text-zinc-200">Angular / TypeScript</span>. Outside core web apps, I build LLM applications with Azure OpenAI, RAG, and real-time computer vision pipelines.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a href="#projects" className="btn-gold group">
                <span>View Projects</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="/SANAKYAN_RESUME.pdf?v=20261227"
                download="Sanakyan_S_Resume.pdf"
                className="btn-outline-dev"
              >
                <Download size={15} className="text-[#c7a86b]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & Location Row */}
            <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-white/[0.07] text-xs font-mono text-silver">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <MapPin size={13} className="text-[#c7a86b]" />
                Chennai, India
              </span>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/SanakyanS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-silver hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/sanakyan-s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-silver hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="mailto:sanakyan2004@gmail.com"
                  className="inline-flex items-center gap-1.5 text-silver hover:text-white transition-colors"
                  aria-label="Email Sanakyan"
                >
                  <Mail size={14} />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Code & Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
