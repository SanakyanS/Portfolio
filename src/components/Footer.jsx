import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, Download } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#09090b] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3 text-xs font-mono text-silver">
          <span className="w-6 h-6 rounded-md bg-[#141418] border border-white/10 flex items-center justify-center text-[#c7a86b] font-semibold">
            S
          </span>
          <span>© {year} Sanakyan S · Chennai, India</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/SANAKYAN_RESUME.pdf?v=20261227"
            download="Sanakyan_S_Resume.pdf"
            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-[#c7a86b]/35 hover:border-[#c7a86b] text-[#c7a86b] hover:bg-[#c7a86b]/10 transition-colors"
          >
            <Download size={12} />
            <span>Resume</span>
          </a>

          <a
            href="https://github.com/SanakyanS"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border border-white/[0.08] hover:border-[#c7a86b]/45 text-silver hover:text-white transition-colors"
          >
            <Github size={14} />
          </a>
          <a
            href="https://linkedin.com/in/sanakyan-s"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border border-white/[0.08] hover:border-[#c7a86b]/45 text-silver hover:text-white transition-colors"
          >
            <Linkedin size={14} />
          </a>
          <a
            href="mailto:sanakyan2004@gmail.com"
            aria-label="Email"
            className="p-2 rounded-lg border border-white/[0.08] hover:border-[#c7a86b]/45 text-silver hover:text-white transition-colors"
          >
            <Mail size={14} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="p-2 rounded-lg border border-white/[0.08] hover:border-[#c7a86b]/45 text-silver hover:text-[#c7a86b] transition-colors"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
