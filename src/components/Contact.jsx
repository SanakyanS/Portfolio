import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
  AlertCircle,
  Loader2,
  ExternalLink,
  Copy,
  Check,
  Download,
} from 'lucide-react';

const RECIPIENT_EMAIL = 'sanakyan2004@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: RECIPIENT_EMAIL,
    href: `mailto:${RECIPIENT_EMAIL}`,
    copyable: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sanakyan-s',
    href: 'https://linkedin.com/in/sanakyan-s',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7604930970',
    href: 'tel:+917604930970',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chennai, India',
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'activation_needed' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
      } else if (data.message && data.message.toLowerCase().includes('activation')) {
        setStatus('activation_needed');
      } else {
        setErrorMsg(data.message || 'Unable to deliver message right now. You can email me directly.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. You can use "Open Mail App" below to send directly.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMsg('');
    setFormData({ name: '', email: '', message: '' });
  };

  const mailtoLink = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    formData.name ? `Portfolio Inquiry from ${formData.name}` : 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    formData.message ? `${formData.message}\n\n— ${formData.name} (${formData.email})` : ''
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <span className="eyebrow-label mb-2">CONTACT</span>
          <h2 className="h2-section mb-2">Let&apos;s build something meaningful.</h2>
          <p className="text-sm text-silver max-w-xl">
            Open to Software Engineering, Python Full Stack, and AI/ML opportunities. Reach out directly or drop a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Direct channels + Resume download card */}
          <div className="lg:col-span-5 space-y-3">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.label}
                  className="dev-card rounded-xl p-4 flex items-center justify-between gap-3 group"
                >
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 min-w-0 flex-1"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] shrink-0">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                          {channel.label}
                        </span>
                        <span className="text-sm font-medium text-ivory group-hover:text-white truncate block">
                          {channel.value}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-9 h-9 rounded-lg bg-[#c7a86b]/10 border border-[#c7a86b]/25 flex items-center justify-center text-[#c7a86b] shrink-0">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                          {channel.label}
                        </span>
                        <span className="text-sm font-medium text-ivory truncate block">
                          {channel.value}
                        </span>
                      </div>
                    </div>
                  )}

                  {channel.copyable ? (
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 transition-colors shrink-0"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-zinc-500 hover:text-[#c7a86b] transition-colors shrink-0"
                      aria-label={`Open ${channel.label}`}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  ) : null}
                </div>
              );
            })}

            {/* Resume CTA Card */}
            <div className="dev-card rounded-xl p-4 flex items-center justify-between gap-3 bg-[#141418]">
              <div>
                <div className="text-xs font-semibold text-ivory">Latest Resume (PDF)</div>
                <div className="text-[11px] font-mono text-zinc-500">Updated · 2 pages</div>
              </div>
              <a
                href="/SANAKYAN_RESUME.pdf?v=20261227"
                download="Sanakyan_S_Resume.pdf"
                className="btn-outline-dev text-xs py-2 px-3.5 shrink-0"
              >
                <Download size={13} className="text-[#c7a86b]" />
                <span>Download</span>
              </a>
            </div>
          </div>

          {/* Right: Working Contact Form */}
          <div className="lg:col-span-7 dev-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Send a Message</h3>
                <p className="text-xs text-silver">Delivered straight to my inbox.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                24–48h reply
              </span>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-3"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 size={22} />
                </div>
                <h4 className="text-base font-semibold text-ivory">Message Delivered!</h4>
                <p className="text-sm text-silver max-w-sm mx-auto">
                  Thanks for reaching out. I received your message and will reply soon.
                </p>
                <button
                  onClick={handleReset}
                  className="text-xs font-mono text-[#c7a86b] hover:underline pt-1"
                >
                  Send another message
                </button>
              </motion.div>
            ) : status === 'activation_needed' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-4"
              >
                <div className="w-11 h-11 rounded-full bg-[#c7a86b]/15 border border-[#c7a86b]/30 flex items-center justify-center mx-auto text-[#c7a86b]">
                  <Mail size={20} />
                </div>
                <h4 className="text-base font-semibold text-ivory">One-Time Activation Needed</h4>
                <p className="text-xs sm:text-sm text-silver max-w-md mx-auto leading-relaxed">
                  FormSubmit sent an <strong className="text-ivory">&quot;Activate Form&quot;</strong> link to{' '}
                  <span className="text-[#c7a86b]">{RECIPIENT_EMAIL}</span>. Click it once and all future messages will deliver automatically.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a href={mailtoLink} className="btn-gold text-xs py-2.5 px-4">
                    <ExternalLink size={13} />
                    <span>Send via Email App</span>
                  </a>
                  <button onClick={handleReset} className="btn-outline-dev text-xs py-2.5 px-4">
                    Back
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-[#0d0d10] border border-white/[0.08] focus:border-[#c7a86b]/60 rounded-lg px-3.5 py-2.5 text-sm text-ivory placeholder-zinc-600 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full bg-[#0d0d10] border border-white/[0.08] focus:border-[#c7a86b]/60 rounded-lg px-3.5 py-2.5 text-sm text-ivory placeholder-zinc-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Sanakyan, I'd like to discuss..."
                    className="w-full bg-[#0d0d10] border border-white/[0.08] focus:border-[#c7a86b]/60 rounded-lg px-3.5 py-2.5 text-sm text-ivory placeholder-zinc-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-mono">
                    <div className="flex items-start gap-2">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={mailtoLink}
                      className="text-[#c7a86b] underline ml-5 inline-flex items-center gap-1"
                    >
                      Open Mail App instead
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-gold flex-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoLink}
                    className="btn-outline-dev text-xs sm:text-sm py-2.5 justify-center shrink-0"
                  >
                    <ExternalLink size={13} />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
