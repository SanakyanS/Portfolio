import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ scrolled, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-white/[0.07] py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between"
        aria-label="Main Navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group"
          aria-label="Sanakyan S Home"
        >
          <span className="w-7 h-7 rounded-lg bg-[#141418] border border-white/10 group-hover:border-[#c7a86b]/60 flex items-center justify-center font-mono text-xs font-semibold text-[#c7a86b] transition-colors">
            S
          </span>
          <span className="text-sm font-semibold tracking-tight text-ivory group-hover:text-white transition-colors">
            sanakyan<span className="text-[#c7a86b]">.dev</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1 bg-[#111114]/80 border border-white/[0.06] rounded-full px-1.5 py-1">
          {NAV_LINKS.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`relative px-3.5 py-1.5 text-[13px] rounded-full transition-colors block ${
                    isActive ? 'text-white font-medium' : 'text-silver hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-white/[0.08] border border-white/[0.08] rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume Button */}
        <div className="hidden md:flex items-center">
          <a
            href="/SANAKYAN_RESUME.pdf?v=20261227"
            download="Sanakyan_S_Resume.pdf"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#f4f4f5] hover:text-[#09090b] bg-[#141418] hover:bg-[#c7a86b] border border-white/10 hover:border-[#c7a86b] px-3.5 py-1.5 rounded-lg transition-all duration-200"
            aria-label="Download Resume"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-silver hover:text-white hover:bg-white/[0.06] transition-colors"
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#09090b]/98 backdrop-blur-xl border-b border-white/[0.08]"
          >
            <div className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#c7a86b] bg-[#c7a86b]/[0.08]'
                        : 'text-silver hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/[0.06]">
                <a
                  href="/SANAKYAN_RESUME.pdf?v=20261227"
                  download="Sanakyan_S_Resume.pdf"
                  className="btn-gold w-full justify-center text-sm py-2.5"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
