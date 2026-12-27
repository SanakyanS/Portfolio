import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock } from 'lucide-react';

const CERTIFICATIONS = [
  {
    name: 'Develop an AI with the Azure AI Foundry SDK',
    issuer: 'Microsoft',
    status: 'Completed',
    area: 'Cloud AI & SDKs',
  },
  {
    name: 'Microsoft SQL Foundations',
    issuer: 'Microsoft',
    status: 'Completed',
    area: 'Databases & SQL',
  },
  {
    name: 'Prompt Engineering',
    issuer: 'Vanderbilt University · Coursera',
    status: 'Completed',
    area: 'Generative AI',
  },
  {
    name: 'Software Engineering',
    issuer: 'Coursera',
    status: 'Completed',
    area: 'SDLC & Architecture',
  },
  {
    name: 'Full Stack Development',
    issuer: 'Imarticus Learning',
    status: 'Completed',
    area: 'Web Engineering',
  },
  {
    name: 'How to Build Chatbots',
    issuer: 'IBM Developer Skills Network',
    status: 'Completed',
    area: 'Conversational AI',
  },
  {
    name: 'Agentic AI',
    issuer: 'Udemy',
    status: 'In Progress',
    area: 'Autonomous Agents',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 sm:py-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow-label mb-2">CERTIFICATIONS</span>
            <h2 className="h2-section">Credentials &amp; Coursework</h2>
          </div>
          <p className="text-xs font-mono text-silver">
            6 completed · 1 in progress
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert, index) => {
            const inProgress = cert.status === 'In Progress';
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="dev-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b]">
                      <Award size={16} />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                        inProgress
                          ? 'bg-amber-400/10 border-amber-400/25 text-amber-300'
                          : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                      }`}
                    >
                      {inProgress ? <Clock size={10} /> : <CheckCircle2 size={10} />}
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-[15px] font-semibold text-ivory leading-snug mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-silver">{cert.issuer}</p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  {cert.area}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
